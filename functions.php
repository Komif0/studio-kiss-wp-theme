<?php
if (!defined('ABSPATH')) {
    exit;
}

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('studiokiss-style', get_stylesheet_uri(), [], '1.0.0');
    wp_enqueue_script(
        'studiokiss-main',
        get_template_directory_uri() . '/assets/js/main.js',
        [],
        '1.0.0',
        true
    );
});