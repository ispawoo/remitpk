<?php
// front-page.php — WordPress uses this for static front page
// Force 'home' template then include master template
global $post;
if ( $post && $post->ID ) {
    update_post_meta( $post->ID, '_remitpk_tpl', 'home' );
}
include get_template_directory() . '/index.php';
