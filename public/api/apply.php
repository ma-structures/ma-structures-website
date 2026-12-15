<?php
// Hostinger (PHP) version of the careers endpoint: emails a job application through Resend.
// The Resend key lives in ma-config.php in public_html (blocked from the web by .htaccess). Never commit it.
// .htaccess maps /api/apply to this file, so the Careers page needs no change.

header('Content-Type: application/json');
header('Cache-Control: no-store');

function reply($status, $data) {
  http_response_code($status);
  echo json_encode($data);
  exit;
}
function clip($v, $n) { return mb_substr(trim((string)($v ?? '')), 0, $n); }
function esc($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['ok' => false, 'error' => 'Method not allowed']);

// Secret settings live in ma-config.php (in public_html or a folder above it; .htaccess blocks it
// from the web). Use the first copy that actually contains a key; skip empty or broken copies.
$config = [];
$cfgCandidates = [
  dirname(__DIR__) . '/ma-config.php',
  dirname(__DIR__, 2) . '/ma-config.php',
  dirname(__DIR__, 3) . '/ma-config.php',
  dirname(__DIR__, 4) . '/ma-config.php',
  __DIR__ . '/config.php',
];
foreach ($cfgCandidates as $cfgFile) {
  if (!@is_readable($cfgFile)) continue;
  $c = @include $cfgFile;
  if (is_array($c) && !empty($c['RESEND_API_KEY'])) { $config = $c; break; }
}
$key  = $config['RESEND_API_KEY'] ?? getenv('RESEND_API_KEY');
$to   = $config['CAREERS_TO_EMAIL'] ?? 'mastructures2019@gmail.com';
$from = $config['RESEND_FROM'] ?? 'M.A Structures Careers <onboarding@resend.dev>';
if (!$key) reply(500, ['ok' => false, 'error' => 'Email is not configured']);

$body = json_decode(file_get_contents('php://input'), true);
if (!is_array($body)) reply(400, ['ok' => false, 'error' => 'Invalid request']);

// Honeypot: bots fill hidden fields, people don't.
if (!empty($body['website'])) reply(200, ['ok' => true]);

$role          = clip($body['role'] ?? '', 80);
$name          = clip($body['name'] ?? '', 100);
$phone         = clip($body['phone'] ?? '', 30);
$email         = clip($body['email'] ?? '', 120);
$experience    = clip($body['experience'] ?? '', 60);
$location      = clip($body['location'] ?? '', 80);
$qualification = clip($body['qualification'] ?? '', 80);
$college       = clip($body['college'] ?? '', 120);
$passedOutYear = clip($body['passedOutYear'] ?? '', 4);
$message       = clip($body['message'] ?? '', 3000);

if (!$role || !$name || !$phone) reply(400, ['ok' => false, 'error' => 'Name, phone and role are required']);
if (!$email || !preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/', $email)) reply(400, ['ok' => false, 'error' => 'Please enter a valid email']);
if (!$location || !$qualification) reply(400, ['ok' => false, 'error' => 'Location and qualification are required']);
$yr = ctype_digit($passedOutYear) ? (int)$passedOutYear : 0;
if ($yr < 1980 || $yr > (int)date('Y') + 1) reply(400, ['ok' => false, 'error' => 'Please enter a valid passed-out year']);

$resume = $body['resume'] ?? null;
if (!is_array($resume) || empty($resume['content'])) reply(400, ['ok' => false, 'error' => 'Please attach your resume']);
$filename = preg_replace('/[^\w.\- ]/', '_', clip($resume['filename'] ?? '', 120)) ?: 'resume.pdf';
$ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
if (!in_array($ext, ['pdf', 'doc', 'docx'], true)) reply(400, ['ok' => false, 'error' => 'CV must be PDF or Word']);
$content = (string)$resume['content'];
if (strlen($content) * 0.75 > 3 * 1024 * 1024) reply(400, ['ok' => false, 'error' => 'CV is larger than 3 MB']);

$rows = [
  ['Role', $role], ['Name', $name], ['Phone', $phone], ['Email', $email],
  ['Current location', $location], ['Qualification', $qualification], ['Passed-out year', (string)$yr],
  ['College / Institute', $college ?: '-'], ['Experience', $experience ?: '-'],
];
$html = '<h2 style="font-family:Arial,sans-serif;margin:0 0 12px">New job application: ' . esc($role) . '</h2>'
  . '<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">';
foreach ($rows as [$k, $v]) {
  $html .= '<tr><td style="padding:6px 14px 6px 0;color:#666">' . $k . '</td><td style="padding:6px 0"><strong>' . esc($v) . '</strong></td></tr>';
}
$html .= '</table>';
if ($message) $html .= '<p style="font-family:Arial,sans-serif;font-size:14px;margin-top:16px;white-space:pre-wrap">' . esc($message) . '</p>';
$html .= '<p style="font-family:Arial,sans-serif;font-size:12px;color:#999;margin-top:20px">Sent from the Careers page of the M.A Structures website. CV attached.</p>';

$payload = json_encode([
  'from'        => $from,
  'to'          => [$to],
  'subject'     => "Job application: $role - $name",
  'html'        => $html,
  'reply_to'    => $email,
  'attachments' => [['filename' => $filename, 'content' => $content]],
]);

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
  CURLOPT_POST           => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT        => 30,
  CURLOPT_HTTPHEADER     => ['Authorization: Bearer ' . $key, 'Content-Type: application/json'],
  CURLOPT_POSTFIELDS     => $payload,
]);
$out = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$err = curl_error($ch);
curl_close($ch);

if ($out === false || $status < 200 || $status >= 300) {
  error_log('Resend error ' . $status . ' ' . ($err ?: $out));
  reply(502, ['ok' => false, 'error' => 'Could not send']);
}
reply(200, ['ok' => true]);
