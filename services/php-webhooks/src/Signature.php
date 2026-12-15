<?php
declare(strict_types=1);
namespace Vexora\Webhooks;
final class Signature {
 public static function verify(string $payload,string $provided,string $secret): bool {
  if($secret==="" || !str_starts_with($provided,"sha256=")) return false;
  return hash_equals("sha256=".hash_hmac("sha256",$payload,$secret),$provided);
 }
}
