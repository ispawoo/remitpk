/* RemitPK Customizer Controls Enhancement */
(function ($) {
'use strict';

wp.customize.bind('ready', function () {

    // ── Add section descriptions with tips ──────────────────
    var tips = {
        'rpk_colors':      '💡 Changes apply instantly in the preview. Primary Color affects buttons, links, and accents throughout the site.',
        'rpk_typography':  '💡 Font changes load from Google Fonts and apply in real-time. Syne + DM Sans is the recommended combination.',
        'rpk_hero':        '💡 These stats appear below the hero heading. Use concise, credible numbers to build trust.',
        'rpk_affiliate':   '💡 Paste your full affiliate URL including tracking parameters. All "Transfer →" buttons on the site will use these links.',
        'rpk_rates_manual':'💡 These rates are shown when no automated update has been received. Update them manually or set up GitHub Actions for automatic updates.',
        'rpk_social':      '💡 Social links appear in the footer. Leave as # to hide individual buttons.',
        'rpk_display':     '💡 Toggle sections on/off globally. Changes apply immediately in preview.',
    };

    Object.keys(tips).forEach(function (sectionId) {
        var section = wp.customize.section(sectionId);
        if (!section) return;
        section.expanded.bind(function (isExpanded) {
            if (!isExpanded) return;
            setTimeout(function () {
                var $content = $('#customize-section-' + sectionId + ' .customize-section-description-container');
                if ($content.length && !$content.find('.rpk-tip').length) {
                    $content.after('<div class="rpk-tip">' + tips[sectionId] + '</div>');
                }
            }, 100);
        });
    });

    // ── Add "Open Customizer" button to admin bar shortcut hint ─
    var $panel = $('#customize-panel-rpk_panel');
    if ($panel.length) {
        $panel.find('.accordion-section-title').first().append(
            '<span class="rpk-panel-badge">🇵🇰</span>'
        );
    }

    // ── Color preview swatches ───────────────────────────────
    function addColorPreview(settingId, label) {
        wp.customize(settingId, function (setting) {
            setting.bind(function (val) {
                var $ctrl = $('#customize-control-' + settingId);
                $ctrl.find('.rpk-color-preview').remove();
                $ctrl.append('<div class="rpk-color-preview" style="background:' + val + ';width:100%;height:6px;border-radius:3px;margin-top:6px"></div>');
            });
        });
    }

    ['rpk_accent_color','rpk_accent_color2','rpk_nav_bg','rpk_nav_border','rpk_footer_bg','rpk_page_bg'].forEach(function(id) {
        addColorPreview(id);
    });

    // ── Font preview ─────────────────────────────────────────
    wp.customize('rpk_font_display', function (setting) {
        setting.bind(function (val) {
            var $ctrl = $('#customize-control-rpk_font_display');
            $ctrl.find('.rpk-font-preview').remove();
            $ctrl.append('<div class="rpk-font-preview" style="font-family:\'' + val + '\',sans-serif;font-size:18px;font-weight:700;margin-top:8px;color:#0A0A0F">' + val + ': The quick brown fox</div>');
        });
    });

    wp.customize('rpk_font_body', function (setting) {
        setting.bind(function (val) {
            var $ctrl = $('#customize-control-rpk_font_body');
            $ctrl.find('.rpk-font-preview').remove();
            $ctrl.append('<div class="rpk-font-preview" style="font-family:\'' + val + '\',sans-serif;font-size:14px;margin-top:8px;color:#3A3A4A">' + val + ': The quick brown fox jumps over the lazy dog.</div>');
        });
    });

    // ── Affiliate link status indicator ─────────────────────
    var affFields = {
        'rpk_aff_wise':    'Wise',
        'rpk_aff_wr':      'WorldRemit',
        'rpk_aff_remitly': 'Remitly',
        'rpk_aff_wu':      'Western Union',
    };

    Object.keys(affFields).forEach(function (id) {
        wp.customize(id, function (setting) {
            setting.bind(function (val) {
                var $ctrl = $('#customize-control-' + id);
                $ctrl.find('.rpk-aff-status').remove();
                var isEmpty = !val || val === '#' || val === '';
                var statusHtml = isEmpty
                    ? '<div class="rpk-aff-status rpk-aff-empty">⚠️ Not set — using # placeholder</div>'
                    : '<div class="rpk-aff-status rpk-aff-set">✓ Affiliate link set</div>';
                $ctrl.append(statusHtml);
            });
            // Trigger on load
            setTimeout(function () {
                var val = setting.get();
                var $ctrl = $('#customize-control-' + id);
                $ctrl.find('.rpk-aff-status').remove();
                var isEmpty = !val || val === '#' || val === '';
                $ctrl.append(isEmpty
                    ? '<div class="rpk-aff-status rpk-aff-empty">⚠️ Not set — using # placeholder</div>'
                    : '<div class="rpk-aff-status rpk-aff-set">✓ Affiliate link set</div>'
                );
            }, 500);
        });
    });

    // ── Rate field helpers ───────────────────────────────────
    setTimeout(function () {
        $('#customize-control-rpk_rate_wise_gbp_rate').before(
            '<li class="customize-control"><p style="font-size:12px;color:#666;padding:8px 12px;background:#f0f8f4;border-radius:6px;border-left:3px solid #1A6B4A">These rates override the hardcoded fallback values. Set up GitHub Actions for automatic 4-hourly updates.</p></li>'
        );
    }, 1000);

});

}(jQuery));
