<?php
/**
 * RemitPK Theme — Master Template
 * Handles ALL pages. RPK data is embedded inline before any JS runs.
 */

// Safety: if functions not loaded yet (direct file access), exit
if ( ! function_exists( 'get_post_meta' ) ) { exit; }

// ── Determine which page template to show ──────────────────
global $post;
$tpl = 'home';
if ( $post && $post->ID ) {
    $meta = get_post_meta( $post->ID, '_remitpk_tpl', true );
    if ( $meta ) $tpl = $meta;
}
if ( is_front_page() && ! $tpl ) $tpl = 'home';

// ── Build ALL rates ─────────────────────────────────────────
$all_rates = array();
foreach ( array( 'GBP', 'AED', 'SAR', 'USD', 'CAD', 'EUR' ) as $cur ) {
    $all_rates[ $cur ] = rpk_rates( $cur );
}

// ── Affiliate URLs ──────────────────────────────────────────
$aff = array(
    'wise'         => get_option( 'rpk_aff_wise',    '' ) ?: '#',
    'worldremit'   => get_option( 'rpk_aff_wr',      '' ) ?: '#',
    'remitly'      => get_option( 'rpk_aff_remitly', '' ) ?: '#',
    'westernunion' => get_option( 'rpk_aff_wu',      '' ) ?: '#',
);

// ── Customizer values ───────────────────────────────────────
$custom = array(
    'siteName'        => get_theme_mod( 'rpk_site_name',     'RemitPK' ),
    'tagline'         => get_theme_mod( 'rpk_tagline',        'Send Money to Pakistan Smarter.' ),
    'heroSubtitle'    => get_theme_mod( 'rpk_hero_subtitle',  'Compare Wise, WorldRemit, Western Union and more — save up to £60 per transfer. Real rates, zero hidden fees.' ),
    'accentColor'     => get_theme_mod( 'rpk_accent_color',  '#1A6B4A' ),
    'accentColor2'    => get_theme_mod( 'rpk_accent_color2', '#22915F' ),
    'navBg'           => get_theme_mod( 'rpk_nav_bg',        '#ffffff' ),
    'navBorder'       => get_theme_mod( 'rpk_nav_border',    '#1A6B4A' ),
    'footerBg'        => get_theme_mod( 'rpk_footer_bg',     '#0D0D12' ),
    'fontDisplay'     => get_theme_mod( 'rpk_font_display',  'Syne' ),
    'fontBody'        => get_theme_mod( 'rpk_font_body',     'DM Sans' ),
    'stat1Num'        => get_theme_mod( 'rpk_stat1_num',     '$38.3B' ),
    'stat1Lbl'        => get_theme_mod( 'rpk_stat1_lbl',     'Pakistan remittances 2025' ),
    'stat2Num'        => get_theme_mod( 'rpk_stat2_num',     '£42' ),
    'stat2Lbl'        => get_theme_mod( 'rpk_stat2_lbl',     'Average savings per transfer' ),
    'stat3Num'        => get_theme_mod( 'rpk_stat3_num',     '5+' ),
    'stat3Lbl'        => get_theme_mod( 'rpk_stat3_lbl',     'Providers compared' ),
    'calcTitle'       => get_theme_mod( 'rpk_calc_title',    'Find the best rate now' ),
    'defaultCurrency' => get_theme_mod( 'rpk_default_cur',   'GBP' ),
    'contactEmail'    => get_theme_mod( 'rpk_contact_email', 'hello@remitpk.com' ),
    'contactCity'     => get_theme_mod( 'rpk_contact_city',  'Islamabad, Pakistan' ),
    'contactPartner'  => get_theme_mod( 'rpk_contact_partner','partnerships@remitpk.com' ),
    'aboutText1'      => get_theme_mod( 'rpk_about_text1',   'RemitPK was founded after our team got tired of losing money on every transfer home.' ),
    'aboutText2'      => get_theme_mod( 'rpk_about_text2',   'So we built the tool we wished existed — a single place to compare all major providers.' ),
    'aboutStat1Num'   => get_theme_mod( 'rpk_about_s1_num',  '$38B+' ),
    'aboutStat1Lbl'   => get_theme_mod( 'rpk_about_s1_lbl',  'Pakistan received in remittances FY2025' ),
    'aboutStat2Num'   => get_theme_mod( 'rpk_about_s2_num',  '£42' ),
    'aboutStat2Lbl'   => get_theme_mod( 'rpk_about_s2_lbl',  'Average savings per transfer' ),
    'aboutStat3Num'   => get_theme_mod( 'rpk_about_s3_num',  '10K+' ),
    'aboutStat3Lbl'   => get_theme_mod( 'rpk_about_s3_lbl',  'Pakistanis using RemitPK monthly' ),
    'teamName1'       => get_theme_mod( 'rpk_team1_name',    'Yasir Ispawoo' ),
    'teamRole1'       => get_theme_mod( 'rpk_team1_role',    'Founder & Developer' ),
    'teamName2'       => get_theme_mod( 'rpk_team2_name',    'Sara N.' ),
    'teamRole2'       => get_theme_mod( 'rpk_team2_role',    'Content & Research' ),
    'teamName3'       => get_theme_mod( 'rpk_team3_name',    'M. Khan' ),
    'teamRole3'       => get_theme_mod( 'rpk_team3_role',    'UAE Correspondent' ),
    'facebookUrl'     => get_theme_mod( 'rpk_facebook',      '#' ),
    'twitterUrl'      => get_theme_mod( 'rpk_twitter',       '#' ),
    'linkedinUrl'     => get_theme_mod( 'rpk_linkedin',      '#' ),
    'youtubeUrl'      => get_theme_mod( 'rpk_youtube',       '#' ),
    'nlTitle'         => get_theme_mod( 'rpk_nl_title',      'Get rate alerts in your inbox' ),
    'nlSubtitle'      => get_theme_mod( 'rpk_nl_subtitle',   "We'll notify you when GBP/PKR hits your target rate. Free, no spam." ),
    'footerTagline'   => get_theme_mod( 'rpk_footer_tagline',"Pakistan's most trusted remittance comparison tool." ),
    'showTrustBar'    => (bool) get_theme_mod( 'rpk_show_trust',      true ),
    'showNewsletter'  => (bool) get_theme_mod( 'rpk_show_nl',         true ),
    'showScrollTop'   => (bool) get_theme_mod( 'rpk_show_scrolltop',  true ),
    'disclaimer'      => get_theme_mod( 'rpk_disclaimer',   'Rates indicative only. Updated today. We earn affiliate commissions — this does not affect our rankings.' ),
);

// ── Asset URLs ──────────────────────────────────────────────
$theme_uri = get_template_directory_uri();

// ── Page title ──────────────────────────────────────────────
$page_title = get_bloginfo('name') . ' — ' . get_bloginfo('description');
if ( $post && $post->ID && ! is_front_page() ) {
    $page_title = get_the_title( $post->ID ) . ' | ' . get_bloginfo('name');
}
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="<?php echo esc_attr( get_bloginfo('description') ); ?>">
<title><?php echo esc_html( $page_title ); ?></title>

<!-- Preconnect for fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- RemitPK CSS -->
<link rel="stylesheet" href="<?php echo esc_url( $theme_uri . '/assets/app.css' ); ?>?v=<?php echo REMITPK_VER; ?>">

<!-- WP Head (SEO plugins, etc) -->
<?php wp_head(); ?>

<!-- ══ RPK DATA — defined BEFORE app.js so it's always available ══ -->
<script>
window.RPK = {
    page:     <?php echo wp_json_encode( $tpl ); ?>,
    rates:    <?php echo wp_json_encode( $all_rates ); ?>,
    aff:      <?php echo wp_json_encode( $aff ); ?>,
    homeUrl:  <?php echo wp_json_encode( home_url() ); ?>,
    restUrl:  <?php echo wp_json_encode( rest_url( 'remitpk/v1/' ) ); ?>,
    nonce:    <?php echo wp_json_encode( wp_create_nonce( 'wp_rest' ) ); ?>,
    imgUrl:   <?php echo wp_json_encode( $theme_uri . '/assets/img/' ); ?>,
    custom:   <?php echo wp_json_encode( $custom ); ?>
};
</script>
</head>
<body <?php body_class( 'remitpk-body' ); ?> style="margin:0;padding:0">

<!-- App mount point -->
<div id="rpk"></div>

<!-- RemitPK JS — loads after RPK data is defined -->
<script src="<?php echo esc_url( $theme_uri . '/assets/app.js' ); ?>?v=<?php echo REMITPK_VER; ?>"></script>

<?php
// Customizer preview scripts only in customize preview
if ( is_customize_preview() ) {
    wp_enqueue_script( 'jquery' );
    wp_enqueue_script( 'customize-preview' );
    echo '<script src="' . esc_url( $theme_uri . '/assets/customizer-preview.js' ) . '?v=' . REMITPK_VER . '"></script>';
}
?>

<?php wp_footer(); ?>
</body>
</html>
