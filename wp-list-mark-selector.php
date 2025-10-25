<?php
/**
 * Plugin Name: Wp List Mark Selector
 * Description: リストブロックにカスタムスタイルとボーダー設定を追加
 * Version: 1.0.0
 * Author: NAOQ
 */

 if (!defined('ABSPATH')) {
    exit;
}

// プラグイン定数の定義
define('WP_LIST_MARK_SELECTOR_VERSION', '1.0.1');
define('WP_LIST_MARK_SELECTOR_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('WP_LIST_MARK_SELECTOR_PLUGIN_URL', plugin_dir_url(__FILE__));

class WpListMarkSelector {
    
    private static $instance = null;
    
    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    private function __construct() {
        add_action('enqueue_block_editor_assets', array($this, 'enqueue_editor_assets'));
        add_action('enqueue_block_assets', array($this, 'enqueue_block_assets'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_assets'));
        add_action('init', array($this, 'load_textdomain'));

        // 管理画面にプラグイン設定リンクを追加
        add_filter('plugin_action_links_' . plugin_basename(__FILE__), array($this, 'add_plugin_links'));
    }
    
    public function load_textdomain() {
        load_plugin_textdomain(
            'wp-list-mark-selector',
            false,
            dirname(plugin_basename(__FILE__)) . '/languages'
        );
    }
    
    public function enqueue_editor_assets() {
        // エディタ用JavaScript
        wp_enqueue_script(
            'wp-list-mark-selector-editor',
            WP_LIST_MARK_SELECTOR_PLUGIN_URL . 'js/editor.js',
            array('wp-blocks', 'wp-element', 'wp-editor', 'wp-components', 'wp-i18n'),
            WP_LIST_MARK_SELECTOR_VERSION,
            true
        );

        // 翻訳の設定
        wp_set_script_translations(
            'wp-list-mark-selector-editor',
            'wp-list-mark-selector',
            WP_LIST_MARK_SELECTOR_PLUGIN_DIR . 'languages'
        );
    }

    public function enqueue_block_assets() {
        // エディタ内でのみCSSを読み込む
        if (is_admin()) {
            wp_enqueue_style(
                'wp-list-mark-selector-editor',
                WP_LIST_MARK_SELECTOR_PLUGIN_URL . 'css/editor.css',
                array(),
                WP_LIST_MARK_SELECTOR_VERSION
            );
        }
    }
    
    public function enqueue_frontend_assets() {
        // フロントエンド用CSS
        wp_enqueue_style(
            'wp-list-mark-selector-frontend',
            WP_LIST_MARK_SELECTOR_PLUGIN_URL . 'css/style.css',
            array(),
            WP_LIST_MARK_SELECTOR_VERSION
        );
    }
    
    public function add_plugin_links($links) {
        $settings_link = '<a href="https://github.com/naoqnet/wp-list-mark-selector" target="_blank">' . __('ドキュメント', 'wp-list-mark-selector') . '</a>';
        array_unshift($links, $settings_link);
        return $links;
    }
}

// プラグインの初期化
function wp_list_mark_selector_init() {
    return WpListMarkSelector::get_instance();
}
add_action('plugins_loaded', 'wp_list_mark_selector_init');