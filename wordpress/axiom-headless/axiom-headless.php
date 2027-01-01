<?php
/**
 * Plugin Name: Axiom Headless
 * Description: Lets the Axiom storefront read this WooCommerce catalog. Does not change checkout.
 * Version: 1.0.0
 * Author: Axiom Research
 */

if (!defined('ABSPATH')) {
  exit;
}

function axiom_headless_origin_ok($origin) {
  if (!$origin) {
    return false;
  }
  $host = wp_parse_url($origin, PHP_URL_HOST);
  if (!$host) {
    return false;
  }
  if ($host === 'localhost' || $host === '127.0.0.1') {
    return true;
  }
  if (substr($host, -10) === 'github.io') {
    return true;
  }
  $extra = trim((string) get_option('axiom_headless_origin', ''));
  return $extra !== '' && untrailingslashit($extra) === untrailingslashit($origin);
}

function axiom_headless_cors_headers($origin) {
  header('Access-Control-Allow-Origin: ' . $origin);
  header('Vary: Origin');
  header('Access-Control-Allow-Methods: GET, OPTIONS');
  header('Access-Control-Allow-Headers: Authorization, Content-Type, Accept');
}

add_action('init', function () {
  if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'OPTIONS') {
    return;
  }
  $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
  if (!axiom_headless_origin_ok($origin)) {
    return;
  }
  axiom_headless_cors_headers($origin);
  header('Access-Control-Max-Age: 86400');
  status_header(204);
  exit;
});

add_filter('rest_pre_serve_request', function ($served) {
  $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
  if (axiom_headless_origin_ok($origin)) {
    axiom_headless_cors_headers($origin);
  }
  return $served;
});

add_action('admin_menu', function () {
  add_options_page('Axiom Headless', 'Axiom Headless', 'manage_options', 'axiom-headless', function () {
    if (!current_user_can('manage_options')) {
      return;
    }
    if (isset($_POST['axiom_headless_origin']) && check_admin_referer('axiom_headless')) {
      update_option('axiom_headless_origin', esc_url_raw(wp_unslash($_POST['axiom_headless_origin'])));
      echo '<div class="updated"><p>Saved.</p></div>';
    }
    $value = esc_attr((string) get_option('axiom_headless_origin', ''));
    echo '<div class="wrap"><h1>Axiom Headless</h1>';
    echo '<p>github.io and localhost can already read the catalog. Add another storefront origin here if you need one.</p>';
    echo '<form method="post">';
    wp_nonce_field('axiom_headless');
    echo '<input name="axiom_headless_origin" class="regular-text" placeholder="https://your-preview.example" value="' . $value . '" /> ';
    submit_button('Save');
    echo '</form></div>';
  });
});
