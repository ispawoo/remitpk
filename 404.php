<?php
// 404.php — loads homepage so user still sees the site
global $post;
$home_id = get_option( 'page_on_front' );
if ( $home_id ) {
    $post = get_post( $home_id );
    setup_postdata( $post );
}
include get_template_directory() . '/index.php';
