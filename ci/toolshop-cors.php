<?php
// The Toolshop frontend sends catalog requests with the non-standard QUERY
// method. Allow it explicitly so browsers can complete the CORS preflight in CI.
return [
    'paths' => ['*'],
    'allowed_methods' => ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'QUERY'],
    'allowed_origins' => ['*'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => ['Content-Disposition'],
    'max_age' => false,
    'supports_credentials' => false,
];
