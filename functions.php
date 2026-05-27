<?php
/**
 * RemitPK Theme — functions.php
 * Author: Yasir Ispawoo (github.com/ispawoo)
 * Version: 2.0.0
 */
if (!defined('ABSPATH')) exit;

define( 'REMITPK_VER', '2.0.0' );

/* ══════════════════════════════════════════════════════════
   1. AUTO-CREATE PAGES ON FIRST ACTIVATION
══════════════════════════════════════════════════════════ */
function remitpk_maybe_setup() {
    if (get_option('remitpk_setup_done')) return;

    $pages = [
        ['title'=>'Home',       'slug'=>'home',         'tpl'=>'home'],
        ['title'=>'Corridors',  'slug'=>'corridors',    'tpl'=>'corridors'],
        ['title'=>'Live Rates', 'slug'=>'live-rates',   'tpl'=>'rates'],
        ['title'=>'Providers',  'slug'=>'providers',    'tpl'=>'providers'],
        ['title'=>'Blog',       'slug'=>'remitpk-blog', 'tpl'=>'blog'],
        ['title'=>'About',      'slug'=>'about',        'tpl'=>'about'],
        ['title'=>'Contact',    'slug'=>'contact',      'tpl'=>'contact'],
        ['title'=>'Disclaimer', 'slug'=>'disclaimer',   'tpl'=>'disclaimer'],
    ];

    $home_id = 0;
    foreach ($pages as $p) {
        $existing = get_page_by_path($p['slug']);
        if (!$existing) {
            $id = wp_insert_post([
                'post_title'  => $p['title'],
                'post_name'   => $p['slug'],
                'post_status' => 'publish',
                'post_type'   => 'page',
            ]);
        } else {
            $id = $existing->ID;
        }
        update_post_meta($id, '_remitpk_tpl', $p['tpl']);
        if ($p['tpl'] === 'home') $home_id = $id;
    }

    if ($home_id) {
        update_option('show_on_front', 'page');
        update_option('page_on_front', $home_id);
    }
    update_option('remitpk_setup_done', 1);
    flush_rewrite_rules();
}
add_action('after_setup_theme', 'remitpk_maybe_setup');

/* ══════════════════════════════════════════════════════════
   2. THEME SUPPORT
══════════════════════════════════════════════════════════ */
add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support('customize-selective-refresh-widgets');
    add_theme_support('html5', ['script', 'style', 'search-form']);
});

/* ══════════════════════════════════════════════════════════
   3. ENQUEUE — Assets loaded directly in index.php template
   wp_head() and wp_footer() still needed for plugins/SEO
══════════════════════════════════════════════════════════ */
add_action('wp_enqueue_scripts', function () {
    // Allow plugins (Rank Math, etc) to enqueue their scripts normally
    // RemitPK CSS+JS are loaded directly in index.php with RPK data inline
    // This ensures RPK object is always defined BEFORE app.js runs
});

function remitpk_get_js_data() {
    $all_rates = [];
    foreach (['GBP','AED','SAR','USD','CAD'] as $c) {
        $all_rates[$c] = rpk_rates($c);
    }
    return [
        'page'      => remitpk_current_tpl(),
        'rates'     => $all_rates,
        'homeUrl'   => home_url(),
        'restUrl'   => rest_url('remitpk/v1/'),
        'nonce'     => wp_create_nonce('wp_rest'),
        'aff'       => [
            'wise'         => get_option('rpk_aff_wise', '#') ?: '#',
            'worldremit'   => get_option('rpk_aff_wr', '#')   ?: '#',
            'remitly'      => get_option('rpk_aff_remitly','#') ?: '#',
            'westernunion' => get_option('rpk_aff_wu', '#')   ?: '#',
        ],
        // Customizer settings passed to JS
        'custom'    => [
            'siteName'        => get_theme_mod('rpk_site_name',    'RemitPK'),
            'tagline'         => get_theme_mod('rpk_tagline',       'Send Money to Pakistan Smarter.'),
            'heroSubtitle'    => get_theme_mod('rpk_hero_subtitle', 'Compare Wise, WorldRemit, Western Union and more — save up to £60 per transfer. Real rates, zero hidden fees.'),
            'accentColor'     => get_theme_mod('rpk_accent_color', '#1A6B4A'),
            'accentColor2'    => get_theme_mod('rpk_accent_color2','#22915F'),
            'navBg'           => get_theme_mod('rpk_nav_bg',       '#ffffff'),
            'navBorder'       => get_theme_mod('rpk_nav_border',   '#1A6B4A'),
            'footerBg'        => get_theme_mod('rpk_footer_bg',    '#0D0D12'),
            'fontDisplay'     => get_theme_mod('rpk_font_display', 'Syne'),
            'fontBody'        => get_theme_mod('rpk_font_body',    'DM Sans'),
            'stat1Num'        => get_theme_mod('rpk_stat1_num',    '$38.3B'),
            'stat1Lbl'        => get_theme_mod('rpk_stat1_lbl',    'Pakistan remittances 2025'),
            'stat2Num'        => get_theme_mod('rpk_stat2_num',    '£42'),
            'stat2Lbl'        => get_theme_mod('rpk_stat2_lbl',    'Average savings per transfer'),
            'stat3Num'        => get_theme_mod('rpk_stat3_num',    '5+'),
            'stat3Lbl'        => get_theme_mod('rpk_stat3_lbl',    'Providers compared'),
            'contactEmail'    => get_theme_mod('rpk_contact_email','hello@remitpk.com'),
            'contactCity'     => get_theme_mod('rpk_contact_city', 'Islamabad, Pakistan'),
            'contactPartner'  => get_theme_mod('rpk_contact_partner','partnerships@remitpk.com'),
            'aboutText1'      => get_theme_mod('rpk_about_text1',  'RemitPK was founded after our team got tired of losing money on every transfer home.'),
            'aboutText2'      => get_theme_mod('rpk_about_text2',  'So we built the tool we wished existed — a single place to compare all major providers.'),
            'aboutStat1Num'   => get_theme_mod('rpk_about_s1_num', '$38B+'),
            'aboutStat1Lbl'   => get_theme_mod('rpk_about_s1_lbl', 'Pakistan received in remittances FY2025'),
            'aboutStat2Num'   => get_theme_mod('rpk_about_s2_num', '£42'),
            'aboutStat2Lbl'   => get_theme_mod('rpk_about_s2_lbl', 'Average savings per transfer'),
            'aboutStat3Num'   => get_theme_mod('rpk_about_s3_num', '10K+'),
            'aboutStat3Lbl'   => get_theme_mod('rpk_about_s3_lbl', 'Pakistanis using RemitPK monthly'),
            'teamName1'       => get_theme_mod('rpk_team1_name',   'Yasir Ispawoo'),
            'teamRole1'       => get_theme_mod('rpk_team1_role',   'Founder & Developer'),
            'teamName2'       => get_theme_mod('rpk_team2_name',   'Sara N.'),
            'teamRole2'       => get_theme_mod('rpk_team2_role',   'Content & Research'),
            'teamName3'       => get_theme_mod('rpk_team3_name',   'M. Khan'),
            'teamRole3'       => get_theme_mod('rpk_team3_role',   'UAE Correspondent'),
            'facebookUrl'     => get_theme_mod('rpk_facebook',     '#'),
            'twitterUrl'      => get_theme_mod('rpk_twitter',      '#'),
            'linkedinUrl'     => get_theme_mod('rpk_linkedin',     '#'),
            'youtubeUrl'      => get_theme_mod('rpk_youtube',      '#'),
            'whatsappNum'     => get_theme_mod('rpk_whatsapp',     ''),
            'nlTitle'         => get_theme_mod('rpk_nl_title',     'Get rate alerts in your inbox'),
            'nlSubtitle'      => get_theme_mod('rpk_nl_subtitle',  "We'll notify you when GBP/PKR hits your target rate. Free, no spam."),
            'footerTagline'   => get_theme_mod('rpk_footer_tagline',"Pakistan's most trusted remittance comparison tool."),
            'showTrustBar'    => get_theme_mod('rpk_show_trust',   true),
            'showNewsletter'  => get_theme_mod('rpk_show_nl',      true),
            'showScrollTop'   => get_theme_mod('rpk_show_scrolltop',true),
            'defaultCurrency' => get_theme_mod('rpk_default_cur',  'GBP'),
            'calcTitle'       => get_theme_mod('rpk_calc_title',   'Find the best rate now'),
            'disclaimer'      => get_theme_mod('rpk_disclaimer',   'Rates indicative only. Updated today. We earn affiliate commissions — this does not affect our rankings.'),
        ],
    ];
}

function remitpk_current_tpl() {
    global $post;
    
    // First, check if post has custom template meta
    if ($post && $post->ID) {
        $tpl = get_post_meta($post->ID, '_remitpk_tpl', true);
        if ($tpl) return $tpl;
    }
    
    // Check front page
    if (is_front_page()) return 'home';
    
    // Check for posts/single
    if (is_singular('post')) return 'blog';
    
    // For pages, try to get slug-based template
    if (is_page()) {
        $slug = get_page_uri($post->ID);
        $slug_map = [
            'corridors'    => 'corridors',
            'live-rates'   => 'rates',
            'providers'    => 'providers',
            'remitpk-blog' => 'blog',
            'about'        => 'about',
            'contact'      => 'contact',
            'disclaimer'   => 'disclaimer',
        ];
        if (isset($slug_map[$slug])) return $slug_map[$slug];
        // Fallback to post meta if exists
        if ($post && $post->ID) {
            $meta_tpl = get_post_meta($post->ID, '_remitpk_tpl', true);
            if ($meta_tpl) return $meta_tpl;
        }
    }
    
    // Default fallback
    return 'home';
}

/* ══════════════════════════════════════════════════════════
   4. CUSTOMIZER — ALL SECTIONS & SETTINGS
══════════════════════════════════════════════════════════ */
add_action('customize_register', 'remitpk_customizer');

function remitpk_customizer($wp_customize) {

    /* ── PANEL: RemitPK ─────────────────────────────── */
    $wp_customize->add_panel('rpk_panel', [
        'title'       => '🇵🇰 RemitPK Settings',
        'description' => 'Customize every aspect of your RemitPK site.',
        'priority'    => 10,
    ]);

    /* ════════════════════════════════════════════
       SECTION: Site Identity
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_identity', [
        'title'    => '🏷️ Site Identity',
        'panel'    => 'rpk_panel',
        'priority' => 10,
    ]);
    remitpk_add_text($wp_customize, 'rpk_site_name',    'rpk_identity', 'Site Name',    'RemitPK');
    remitpk_add_text($wp_customize, 'rpk_tagline',      'rpk_identity', 'Tagline',      'Send Money to Pakistan Smarter.');

    /* ════════════════════════════════════════════
       SECTION: Colors
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_colors', [
        'title'    => '🎨 Colors',
        'panel'    => 'rpk_panel',
        'priority' => 20,
    ]);
    remitpk_add_color($wp_customize, 'rpk_accent_color',  'rpk_colors', 'Primary Color (Green)',     '#1A6B4A');
    remitpk_add_color($wp_customize, 'rpk_accent_color2', 'rpk_colors', 'Secondary Color (Hover)',   '#22915F');
    remitpk_add_color($wp_customize, 'rpk_nav_bg',        'rpk_colors', 'Navigation Background',     '#ffffff');
    remitpk_add_color($wp_customize, 'rpk_nav_border',    'rpk_colors', 'Navigation Border Color',   '#1A6B4A');
    remitpk_add_color($wp_customize, 'rpk_footer_bg',     'rpk_colors', 'Footer Background Color',   '#0D0D12');
    remitpk_add_color($wp_customize, 'rpk_page_bg',       'rpk_colors', 'Page Background Color',     '#FAFAF8');

    /* ════════════════════════════════════════════
       SECTION: Typography
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_typography', [
        'title'    => '🔤 Typography',
        'panel'    => 'rpk_panel',
        'priority' => 30,
    ]);

    $display_fonts = ['Syne','Inter','Plus Jakarta Sans','Space Grotesk','Outfit','Manrope','Raleway','Poppins','Nunito'];
    $body_fonts    = ['DM Sans','Inter','Nunito','Poppins','Lato','Source Sans Pro','Open Sans','Rubik','Manrope'];

    remitpk_add_select($wp_customize, 'rpk_font_display', 'rpk_typography', 'Display / Heading Font',
        array_combine($display_fonts, $display_fonts), 'Syne');
    remitpk_add_select($wp_customize, 'rpk_font_body',    'rpk_typography', 'Body Font',
        array_combine($body_fonts, $body_fonts), 'DM Sans');

    /* ════════════════════════════════════════════
       SECTION: Hero Section
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_hero', [
        'title'    => '🏠 Hero Section',
        'panel'    => 'rpk_panel',
        'priority' => 40,
    ]);
    remitpk_add_text($wp_customize,     'rpk_hero_subtitle', 'rpk_hero', 'Hero Subtitle Text',
        'Compare Wise, WorldRemit, Western Union and more — save up to £60 per transfer. Real rates, zero hidden fees.');
    remitpk_add_text($wp_customize,     'rpk_stat1_num',     'rpk_hero', 'Stat 1 — Number',  '$38.3B');
    remitpk_add_text($wp_customize,     'rpk_stat1_lbl',     'rpk_hero', 'Stat 1 — Label',   'Pakistan remittances 2025');
    remitpk_add_text($wp_customize,     'rpk_stat2_num',     'rpk_hero', 'Stat 2 — Number',  '£42');
    remitpk_add_text($wp_customize,     'rpk_stat2_lbl',     'rpk_hero', 'Stat 2 — Label',   'Average savings per transfer');
    remitpk_add_text($wp_customize,     'rpk_stat3_num',     'rpk_hero', 'Stat 3 — Number',  '5+');
    remitpk_add_text($wp_customize,     'rpk_stat3_lbl',     'rpk_hero', 'Stat 3 — Label',   'Providers compared');

    /* ════════════════════════════════════════════
       SECTION: Calculator
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_calculator', [
        'title'    => '🔢 Calculator',
        'panel'    => 'rpk_panel',
        'priority' => 50,
    ]);
    remitpk_add_text($wp_customize,   'rpk_calc_title',    'rpk_calculator', 'Calculator Card Title',  'Find the best rate now');
    remitpk_add_select($wp_customize, 'rpk_default_cur',   'rpk_calculator', 'Default Currency',
        ['GBP'=>'🇬🇧 GBP — British Pound','AED'=>'🇦🇪 AED — UAE Dirham','SAR'=>'🇸🇦 SAR — Saudi Riyal','USD'=>'🇺🇸 USD — US Dollar','CAD'=>'🇨🇦 CAD — Canadian Dollar'], 'GBP');

    /* ════════════════════════════════════════════
       SECTION: Affiliate Links
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_affiliate', [
        'title'    => '💰 Affiliate Links',
        'panel'    => 'rpk_panel',
        'priority' => 60,
    ]);
    remitpk_add_url($wp_customize, 'rpk_aff_wise',    'rpk_affiliate', 'Wise Affiliate URL',          '');
    remitpk_add_url($wp_customize, 'rpk_aff_wr',      'rpk_affiliate', 'WorldRemit Affiliate URL',    '');
    remitpk_add_url($wp_customize, 'rpk_aff_remitly', 'rpk_affiliate', 'Remitly Affiliate URL',       '');
    remitpk_add_url($wp_customize, 'rpk_aff_wu',      'rpk_affiliate', 'Western Union Affiliate URL', '');

    /* ════════════════════════════════════════════
       SECTION: About Page
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_about', [
        'title'    => 'ℹ️ About Page',
        'panel'    => 'rpk_panel',
        'priority' => 70,
    ]);
    remitpk_add_textarea($wp_customize, 'rpk_about_text1',  'rpk_about', 'About Paragraph 1',
        'RemitPK was founded after our team got tired of losing money on every transfer home.');
    remitpk_add_textarea($wp_customize, 'rpk_about_text2',  'rpk_about', 'About Paragraph 2',
        'So we built the tool we wished existed — a single place to compare all major providers.');
    remitpk_add_text($wp_customize,     'rpk_about_s1_num', 'rpk_about', 'Stats Box — Stat 1 Number', '$38B+');
    remitpk_add_text($wp_customize,     'rpk_about_s1_lbl', 'rpk_about', 'Stats Box — Stat 1 Label',  'Pakistan received in remittances FY2025');
    remitpk_add_text($wp_customize,     'rpk_about_s2_num', 'rpk_about', 'Stats Box — Stat 2 Number', '£42');
    remitpk_add_text($wp_customize,     'rpk_about_s2_lbl', 'rpk_about', 'Stats Box — Stat 2 Label',  'Average savings per transfer');
    remitpk_add_text($wp_customize,     'rpk_about_s3_num', 'rpk_about', 'Stats Box — Stat 3 Number', '10K+');
    remitpk_add_text($wp_customize,     'rpk_about_s3_lbl', 'rpk_about', 'Stats Box — Stat 3 Label',  'Pakistanis using RemitPK monthly');
    remitpk_add_text($wp_customize,     'rpk_team1_name',   'rpk_about', 'Team Member 1 — Name',      'Yasir Ispawoo');
    remitpk_add_text($wp_customize,     'rpk_team1_role',   'rpk_about', 'Team Member 1 — Role',      'Founder & Developer');
    remitpk_add_text($wp_customize,     'rpk_team2_name',   'rpk_about', 'Team Member 2 — Name',      'Sara N.');
    remitpk_add_text($wp_customize,     'rpk_team2_role',   'rpk_about', 'Team Member 2 — Role',      'Content & Research');
    remitpk_add_text($wp_customize,     'rpk_team3_name',   'rpk_about', 'Team Member 3 — Name',      'M. Khan');
    remitpk_add_text($wp_customize,     'rpk_team3_role',   'rpk_about', 'Team Member 3 — Role',      'UAE Correspondent');

    /* ════════════════════════════════════════════
       SECTION: Contact Page
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_contact', [
        'title'    => '📬 Contact Page',
        'panel'    => 'rpk_panel',
        'priority' => 80,
    ]);
    remitpk_add_text($wp_customize, 'rpk_contact_email',   'rpk_contact', 'Email Address',      'hello@remitpk.com');
    remitpk_add_text($wp_customize, 'rpk_contact_city',    'rpk_contact', 'Location / City',    'Islamabad, Pakistan');
    remitpk_add_text($wp_customize, 'rpk_contact_partner', 'rpk_contact', 'Partnerships Email', 'partnerships@remitpk.com');

    /* ════════════════════════════════════════════
       SECTION: Newsletter
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_newsletter', [
        'title'    => '📧 Newsletter Section',
        'panel'    => 'rpk_panel',
        'priority' => 90,
    ]);
    remitpk_add_text($wp_customize,     'rpk_nl_title',    'rpk_newsletter', 'Newsletter Title',    'Get rate alerts in your inbox');
    remitpk_add_text($wp_customize,     'rpk_nl_subtitle', 'rpk_newsletter', 'Newsletter Subtitle', "We'll notify you when GBP/PKR hits your target rate. Free, no spam.");
    remitpk_add_checkbox($wp_customize, 'rpk_show_nl',     'rpk_newsletter', 'Show Newsletter Section', true);

    /* ════════════════════════════════════════════
       SECTION: Social Media Links
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_social', [
        'title'    => '📱 Social Media',
        'panel'    => 'rpk_panel',
        'priority' => 100,
    ]);
    remitpk_add_url($wp_customize, 'rpk_facebook',  'rpk_social', 'Facebook URL',       '#');
    remitpk_add_url($wp_customize, 'rpk_twitter',   'rpk_social', 'Twitter / X URL',    '#');
    remitpk_add_url($wp_customize, 'rpk_linkedin',  'rpk_social', 'LinkedIn URL',       '#');
    remitpk_add_url($wp_customize, 'rpk_youtube',   'rpk_social', 'YouTube URL',        '#');
    remitpk_add_text($wp_customize,'rpk_whatsapp',  'rpk_social', 'WhatsApp Number',    '');

    /* ════════════════════════════════════════════
       SECTION: Footer
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_footer', [
        'title'    => '🦶 Footer',
        'panel'    => 'rpk_panel',
        'priority' => 110,
    ]);
    remitpk_add_text($wp_customize, 'rpk_footer_tagline', 'rpk_footer', 'Footer Tagline',
        "Pakistan's most trusted remittance comparison tool.");

    /* ════════════════════════════════════════════
       SECTION: General / Display Options
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_display', [
        'title'    => '⚙️ Display Options',
        'panel'    => 'rpk_panel',
        'priority' => 120,
    ]);
    remitpk_add_checkbox($wp_customize, 'rpk_show_trust',     'rpk_display', 'Show Trust Bar',          true);
    remitpk_add_checkbox($wp_customize, 'rpk_show_scrolltop', 'rpk_display', 'Show Scroll-to-Top Button', true);
    remitpk_add_textarea($wp_customize, 'rpk_disclaimer',     'rpk_display', 'Rate Disclaimer Text',
        'Rates indicative only. Updated today. We earn affiliate commissions — this does not affect our rankings.');

    /* ════════════════════════════════════════════
       SECTION: Rates (Manual Override)
    ════════════════════════════════════════════ */
    $wp_customize->add_section('rpk_rates_manual', [
        'title'       => '💱 Rate Overrides (Manual)',
        'panel'       => 'rpk_panel',
        'priority'    => 130,
        'description' => 'Override the fallback exchange rates shown in the calculator. These are used when no automated rate update has been received.',
    ]);
    $pairs = [
        ['wise_gbp_rate','Wise GBP→PKR Rate','353.20'],
        ['wise_gbp_fee','Wise GBP Fee (£)','4.13'],
        ['wr_gbp_rate','WorldRemit GBP→PKR Rate','350.80'],
        ['wr_gbp_fee','WorldRemit GBP Fee (£)','2.99'],
        ['remitly_gbp_rate','Remitly GBP→PKR Rate','349.50'],
        ['wu_gbp_rate','Western Union GBP→PKR Rate','343.20'],
        ['wu_gbp_fee','Western Union GBP Fee (£)','9.90'],
    ];
    foreach ($pairs as $pair) {
        remitpk_add_text($wp_customize, 'rpk_rate_'.$pair[0], 'rpk_rates_manual', $pair[1], $pair[2]);
    }
}

/* ══════════════════════════════════════════════════════════
   5. CUSTOMIZER HELPER FUNCTIONS
══════════════════════════════════════════════════════════ */
function remitpk_add_text($c, $id, $section, $label, $default='') {
    $c->add_setting($id, ['default'=>$default,'transport'=>'postMessage','sanitize_callback'=>'sanitize_text_field']);
    $c->add_control($id, ['label'=>$label,'section'=>$section,'type'=>'text']);
}
function remitpk_add_textarea($c, $id, $section, $label, $default='') {
    $c->add_setting($id, ['default'=>$default,'transport'=>'postMessage','sanitize_callback'=>'sanitize_textarea_field']);
    $c->add_control($id, ['label'=>$label,'section'=>$section,'type'=>'textarea']);
}
function remitpk_add_url($c, $id, $section, $label, $default='') {
    $c->add_setting($id, ['default'=>$default,'transport'=>'postMessage','sanitize_callback'=>'esc_url_raw']);
    $c->add_control($id, ['label'=>$label,'section'=>$section,'type'=>'url']);
}
function remitpk_add_color($c, $id, $section, $label, $default='') {
    $c->add_setting($id, ['default'=>$default,'transport'=>'postMessage','sanitize_callback'=>'sanitize_hex_color']);
    $c->add_control(new WP_Customize_Color_Control($c, $id, ['label'=>$label,'section'=>$section]));
}
function remitpk_add_select($c, $id, $section, $label, $choices, $default='') {
    $c->add_setting($id, ['default'=>$default,'transport'=>'postMessage','sanitize_callback'=>'sanitize_text_field']);
    $c->add_control($id, ['label'=>$label,'section'=>$section,'type'=>'select','choices'=>$choices]);
}
function remitpk_add_checkbox($c, $id, $section, $label, $default=true) {
    $c->add_setting($id, ['default'=>$default,'transport'=>'postMessage','sanitize_callback'=>'rest_sanitize_boolean']);
    $c->add_control($id, ['label'=>$label,'section'=>$section,'type'=>'checkbox']);
}

/* ══════════════════════════════════════════════════════════
   6. LIVE PREVIEW JS — postMessage transport
══════════════════════════════════════════════════════════ */
add_action('customize_preview_init', function () {
    wp_enqueue_script('rpk-customizer-preview',
        get_template_directory_uri() . '/assets/customizer-preview.js',
        ['customize-preview', 'rpk-js'], '2.0.0', true);
});

/* Customizer controls JS */
add_action('customize_controls_enqueue_scripts', function () {
    wp_enqueue_script('rpk-customizer-controls',
        get_template_directory_uri() . '/assets/customizer-controls.js',
        ['customize-controls'], '2.0.0', true);
    wp_enqueue_style('rpk-customizer-controls-css',
        get_template_directory_uri() . '/assets/customizer-controls.css',
        [], '2.0.0');
});

/* ══════════════════════════════════════════════════════════
   7. DYNAMIC CSS — inject customizer values as CSS vars
══════════════════════════════════════════════════════════ */
add_action('wp_head', function () {
    $accent   = get_theme_mod('rpk_accent_color',  '#1A6B4A');
    $accent2  = get_theme_mod('rpk_accent_color2', '#22915F');
    $nav_bg   = get_theme_mod('rpk_nav_bg',        '#ffffff');
    $nav_bord = get_theme_mod('rpk_nav_border',    '#1A6B4A');
    $foot_bg  = get_theme_mod('rpk_footer_bg',     '#0D0D12');
    $page_bg  = get_theme_mod('rpk_page_bg',       '#FAFAF8');
    $fd       = get_theme_mod('rpk_font_display',  'Syne');
    $fb       = get_theme_mod('rpk_font_body',     'DM Sans');

    // Calculate light versions of accent
    echo '<style id="rpk-custom-vars">
:root {
  --accent:     '.esc_attr($accent).';
  --accent2:    '.esc_attr($accent2).';
  --nav-bg:     '.esc_attr($nav_bg).';
  --nav-border: '.esc_attr($nav_bord).';
  --footer-bg:  '.esc_attr($foot_bg).';
  --paper:      '.esc_attr($page_bg).';
  --fd: "'.esc_attr($fd).'", sans-serif;
  --fb: "'.esc_attr($fb).'", sans-serif;
}
.nav { background: '.esc_attr($nav_bg).' !important; border-bottom-color: '.esc_attr($nav_bord).' !important; }
.footer { background: '.esc_attr($foot_bg).' !important; }
body, #rpk { background: '.esc_attr($page_bg).' !important; }
</style>';

    // Load custom Google Fonts if different from defaults
    $custom_fonts = array_unique([$fd, $fb]);
    $google_fonts = implode('&family=', array_map(function($f) {
        return urlencode($f) . ':wght@300;400;500;600;700;800';
    }, $custom_fonts));
    echo '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family='.$google_fonts.'&display=swap">';
});

/* ══════════════════════════════════════════════════════════
   8. REST API ENDPOINTS
══════════════════════════════════════════════════════════ */
add_action('rest_api_init', function () {

    // GET rates
    register_rest_route('remitpk/v1', '/rates', [
        'methods'             => 'GET',
        'callback'            => function ($req) {
            $cur   = strtoupper(sanitize_text_field($req->get_param('currency') ?: 'GBP'));
            $rates = get_option('rpk_rates_' . $cur, []);
            return rest_ensure_response(['currency' => $cur, 'rates' => $rates]);
        },
        'permission_callback' => '__return_true',
    ]);

    // POST update rates (GitHub Actions)
    register_rest_route('remitpk/v1', '/rates/update', [
        'methods'             => 'POST',
        'callback'            => function ($req) {
            if (!current_user_can('manage_options')) {
                return new WP_Error('forbidden', 'Forbidden', ['status' => 403]);
            }
            $cur   = strtoupper(sanitize_text_field($req->get_param('currency')));
            $rates = $req->get_param('rates');
            update_option('rpk_rates_' . $cur, $rates);
            update_option('rpk_rates_updated_' . $cur, current_time('mysql'));
            return rest_ensure_response(['success' => true, 'currency' => $cur]);
        },
        'permission_callback' => '__return_true',
    ]);

    // POST contact form
    register_rest_route('remitpk/v1', '/contact', [
        'methods'             => 'POST',
        'callback'            => function ($req) {
            $name    = sanitize_text_field($req->get_param('name'));
            $email   = sanitize_email($req->get_param('email'));
            $subject = sanitize_text_field($req->get_param('subject') ?: 'Contact Form');
            $message = sanitize_textarea_field($req->get_param('message'));
            if (!$name || !is_email($email) || !$message) {
                return new WP_Error('invalid', 'Invalid data', ['status' => 400]);
            }
            $admin = get_option('admin_email');
            $body  = "From: {$name} <{$email}>\n\n{$message}";
            wp_mail($admin, "[RemitPK] {$subject}", $body);
            return rest_ensure_response(['success' => true]);
        },
        'permission_callback' => '__return_true',
    ]);
});

/* ══════════════════════════════════════════════════════════
   9. RATES HELPER — fallback + customizer overrides
══════════════════════════════════════════════════════════ */
function rpk_rates($cur = 'GBP') {
    // 1. Try database (set by GitHub Actions)
    $saved = get_option('rpk_rates_' . strtoupper($cur), []);
    if (!empty($saved)) return $saved;

    // 2. Try customizer manual overrides (GBP only for now)
    if (strtoupper($cur) === 'GBP') {
        $wise_rate = get_theme_mod('rpk_rate_wise_gbp_rate', '');
        if ($wise_rate) {
            return [
                'wise'         => ['rate' => floatval($wise_rate),                                    'fee' => floatval(get_theme_mod('rpk_rate_wise_gbp_fee','4.13')),   'time' => 'Instant'],
                'worldremit'   => ['rate' => floatval(get_theme_mod('rpk_rate_wr_gbp_rate','350.80')), 'fee' => floatval(get_theme_mod('rpk_rate_wr_gbp_fee','2.99')),    'time' => 'Minutes'],
                'remitly'      => ['rate' => floatval(get_theme_mod('rpk_rate_remitly_gbp_rate','349.50')), 'fee' => 0, 'time' => 'Minutes'],
                'westernunion' => ['rate' => floatval(get_theme_mod('rpk_rate_wu_gbp_rate','343.20')), 'fee' => floatval(get_theme_mod('rpk_rate_wu_gbp_fee','9.90')),    'time' => '1-2 days'],
            ];
        }
    }

    // 3. Hardcoded defaults
    $defaults = [
        'GBP' => ['wise'=>['rate'=>353.20,'fee'=>4.13,'time'=>'Instant'],'worldremit'=>['rate'=>350.80,'fee'=>2.99,'time'=>'Minutes'],'remitly'=>['rate'=>349.50,'fee'=>0,'time'=>'Minutes'],'westernunion'=>['rate'=>343.20,'fee'=>9.90,'time'=>'1-2 days']],
        'AED' => ['wise'=>['rate'=>76.40,'fee'=>1.20,'time'=>'Instant'], 'worldremit'=>['rate'=>75.80,'fee'=>0.99,'time'=>'Minutes'], 'remitly'=>['rate'=>75.20,'fee'=>0,'time'=>'Minutes'], 'westernunion'=>['rate'=>73.50,'fee'=>2.50,'time'=>'1-2 days']],
        'SAR' => ['wise'=>['rate'=>74.85,'fee'=>1.10,'time'=>'Instant'], 'worldremit'=>['rate'=>74.20,'fee'=>0.90,'time'=>'Minutes'], 'remitly'=>['rate'=>73.80,'fee'=>0,'time'=>'Minutes'], 'westernunion'=>['rate'=>72.40,'fee'=>2.30,'time'=>'1-2 days']],
        'USD' => ['wise'=>['rate'=>278.50,'fee'=>3.99,'time'=>'Instant'],'worldremit'=>['rate'=>276.40,'fee'=>2.99,'time'=>'Minutes'],'remitly'=>['rate'=>275.00,'fee'=>0,'time'=>'Minutes'],'westernunion'=>['rate'=>271.80,'fee'=>7.50,'time'=>'1-2 days']],
        'CAD' => ['wise'=>['rate'=>205.60,'fee'=>3.20,'time'=>'Instant'],'worldremit'=>['rate'=>203.90,'fee'=>2.50,'time'=>'Minutes'],'remitly'=>['rate'=>202.50,'fee'=>0,'time'=>'Minutes'],'westernunion'=>['rate'=>199.80,'fee'=>5.50,'time'=>'1-2 days']],
        'EUR' => ['wise'=>['rate'=>301.90,'fee'=>3.80,'time'=>'Instant'],'worldremit'=>['rate'=>299.40,'fee'=>2.99,'time'=>'Minutes'],'remitly'=>['rate'=>298.00,'fee'=>0,'time'=>'Minutes'],'westernunion'=>['rate'=>294.50,'fee'=>6.20,'time'=>'1-2 days']],
    ];
    return $defaults[strtoupper($cur)] ?? $defaults['GBP'];
}

/* ══════════════════════════════════════════════════════════
   10. ADMIN SETTINGS PAGE (backup for non-customizer users)
══════════════════════════════════════════════════════════ */
add_action('admin_menu', function () {
    add_theme_page('RemitPK Settings', 'RemitPK', 'manage_options', 'remitpk-settings', 'rpk_settings_page');
});

function rpk_settings_page() {
    if (isset($_POST['rpk_save']) && check_admin_referer('rpk_nonce')) {
        foreach (['rpk_aff_wise','rpk_aff_wr','rpk_aff_remitly','rpk_aff_wu'] as $k) {
            update_option($k, esc_url_raw($_POST[str_replace('rpk_','',$k)] ?? ''));
        }
        echo '<div class="notice notice-success"><p>✓ Settings saved!</p></div>';
    }
    $cur_url = admin_url('customize.php') . '?autofocus[panel]=rpk_panel';
    ?>
    <div class="wrap">
        <h1>🇵🇰 RemitPK Settings</h1>
        <div style="background:#E8F5EF;border:1px solid #1A6B4A;border-radius:8px;padding:20px;margin:20px 0;max-width:600px">
            <strong style="color:#1A6B4A;font-size:16px">✨ New: Live Customizer Available!</strong><br>
            <p style="margin:8px 0 14px;color:#3A3A4A">Customize colors, fonts, content, and all settings with live preview using the WordPress Customizer.</p>
            <a href="<?php echo esc_url($cur_url); ?>" class="button button-primary" style="background:#1A6B4A;border-color:#1A6B4A">
                Open Customizer →
            </a>
        </div>
        <h2>Quick: Affiliate Links</h2>
        <form method="post">
            <?php wp_nonce_field('rpk_nonce'); ?>
            <table class="form-table">
                <tr><th>Wise Affiliate URL</th><td><input name="aff_wise" type="url" value="<?= esc_attr(get_option('rpk_aff_wise','')) ?>" class="large-text" placeholder="https://wise.com/invite"></td></tr>
                <tr><th>WorldRemit Affiliate URL</th><td><input name="aff_wr" type="url" value="<?= esc_attr(get_option('rpk_aff_wr','')) ?>" class="large-text"></td></tr>
                <tr><th>Remitly Affiliate URL</th><td><input name="aff_remitly" type="url" value="<?= esc_attr(get_option('rpk_aff_remitly','')) ?>" class="large-text"></td></tr>
                <tr><th>Western Union Affiliate URL</th><td><input name="aff_wu" type="url" value="<?= esc_attr(get_option('rpk_aff_wu','')) ?>" class="large-text"></td></tr>
            </table>
            <p class="submit"><input type="submit" name="rpk_save" class="button-primary" value="Save Settings"></p>
        </form>
        <hr>
        <h2>Rate Update Status</h2>
        <table class="widefat" style="max-width:400px">
            <thead><tr><th>Currency</th><th>Last Updated</th></tr></thead>
            <tbody>
            <?php foreach(['GBP','AED','SAR','USD','CAD'] as $cur): ?>
            <tr><td><?= $cur ?></td><td><?= esc_html(get_option('rpk_rates_updated_'.$cur,'Never')) ?></td></tr>
            <?php endforeach; ?>
            </tbody>
        </table>
        <p style="margin-top:16px"><a href="<?= esc_url($cur_url) ?>" class="button">Open Customizer for all settings →</a></p>
    </div>
    <?php
}

/* ══════════════════════════════════════════════════════════
   11. ADMIN BAR SHORTCUT TO CUSTOMIZER
══════════════════════════════════════════════════════════ */
add_action('admin_bar_menu', function ($bar) {
    if (!current_user_can('customize')) return;
    $bar->add_node([
        'id'    => 'rpk-customize',
        'title' => '🎨 Customize RemitPK',
        'href'  => admin_url('customize.php') . '?autofocus[panel]=rpk_panel',
        'meta'  => ['title' => 'Open RemitPK Customizer'],
    ]);
}, 999);
