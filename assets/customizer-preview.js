/* RemitPK Customizer Live Preview — postMessage transport */
(function ($) {
'use strict';

var api = wp.customize;

/* ═══════════════════════════════════════════════════════
   HELPER: re-render the full page with updated RPK.custom
═══════════════════════════════════════════════════════ */
function reRender() {
    if (window.App && window.App.go) {
        window.App.go(window.RPK ? (window.RPK.page || 'home') : 'home');
    }
}

function updateCustom(key, val) {
    if (!window.RPK) window.RPK = {};
    if (!window.RPK.custom) window.RPK.custom = {};
    window.RPK.custom[key] = val;
    reRender();
}

/* ═══════════════════════════════════════════════════════
   COLORS — instant CSS variable update (no re-render needed)
═══════════════════════════════════════════════════════ */
function setCSSVar(varName, val) {
    document.documentElement.style.setProperty(varName, val);
}

api('rpk_accent_color', function (setting) {
    setting.bind(function (val) {
        setCSSVar('--accent', val);
        setCSSVar('--accent-lt', hexToRGBA(val, 0.12));
        setCSSVar('--accent-xlt', hexToRGBA(val, 0.06));
    });
});

api('rpk_accent_color2', function (setting) {
    setting.bind(function (val) {
        setCSSVar('--accent2', val);
    });
});

api('rpk_nav_bg', function (setting) {
    setting.bind(function (val) {
        var nav = document.getElementById('rpk-nav');
        if (nav) nav.style.background = val;
    });
});

api('rpk_nav_border', function (setting) {
    setting.bind(function (val) {
        var nav = document.getElementById('rpk-nav');
        if (nav) nav.style.borderBottomColor = val;
    });
});

api('rpk_footer_bg', function (setting) {
    setting.bind(function (val) {
        var ft = document.querySelector('.footer');
        if (ft) ft.style.background = val;
        var nl = document.querySelector('.nl-section');
        if (nl) nl.style.background = '#0D0D12';
    });
});

api('rpk_page_bg', function (setting) {
    setting.bind(function (val) {
        document.body.style.background = val;
        var rpk = document.getElementById('rpk');
        if (rpk) rpk.style.background = val;
    });
});

/* ═══════════════════════════════════════════════════════
   TYPOGRAPHY — re-render on change
═══════════════════════════════════════════════════════ */
api('rpk_font_display', function (setting) {
    setting.bind(function (val) {
        // Load font from Google
        var linkId = 'rpk-custom-font-display';
        var existing = document.getElementById(linkId);
        if (existing) existing.remove();
        var link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(val) + ':wght@400;500;600;700;800&display=swap';
        document.head.appendChild(link);
        setCSSVar('--fd', '"' + val + '", sans-serif');
        updateCustom('fontDisplay', val);
    });
});

api('rpk_font_body', function (setting) {
    setting.bind(function (val) {
        var linkId = 'rpk-custom-font-body';
        var existing = document.getElementById(linkId);
        if (existing) existing.remove();
        var link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(val) + ':wght@300;400;500;600&display=swap';
        document.head.appendChild(link);
        setCSSVar('--fb', '"' + val + '", sans-serif');
        updateCustom('fontBody', val);
    });
});

/* ═══════════════════════════════════════════════════════
   SITE IDENTITY
═══════════════════════════════════════════════════════ */
api('rpk_site_name', function (setting) {
    setting.bind(function (val) {
        updateCustom('siteName', val);
        // Update logo text directly
        document.querySelectorAll('.logo > div:last-child, .logo-footer > div:last-child').forEach(function (el) {
            if (!el.classList.contains('logo-mark')) {
                var name = val || 'RemitPK';
                el.innerHTML = name.slice(0, -2) + '<span>' + name.slice(-2) + '</span>';
            }
        });
    });
});

api('rpk_tagline', function (setting) {
    setting.bind(function (val) { updateCustom('tagline', val); });
});

/* ═══════════════════════════════════════════════════════
   HERO SECTION
═══════════════════════════════════════════════════════ */
api('rpk_hero_subtitle', function (setting) {
    setting.bind(function (val) {
        updateCustom('heroSubtitle', val);
        // Direct DOM update for speed
        var sub = document.querySelector('.hero .sub');
        if (sub) sub.textContent = val;
    });
});

api('rpk_stat1_num', function (s) { s.bind(function (v) { updateCustom('stat1Num', v); document.querySelectorAll('.hs-num').forEach(function(el, i){ if(i===0) el.textContent = v; }); }); });
api('rpk_stat1_lbl', function (s) { s.bind(function (v) { updateCustom('stat1Lbl', v); document.querySelectorAll('.hs-lbl').forEach(function(el, i){ if(i===0) el.textContent = v; }); }); });
api('rpk_stat2_num', function (s) { s.bind(function (v) { updateCustom('stat2Num', v); document.querySelectorAll('.hs-num').forEach(function(el, i){ if(i===1) el.textContent = v; }); }); });
api('rpk_stat2_lbl', function (s) { s.bind(function (v) { updateCustom('stat2Lbl', v); document.querySelectorAll('.hs-lbl').forEach(function(el, i){ if(i===1) el.textContent = v; }); }); });
api('rpk_stat3_num', function (s) { s.bind(function (v) { updateCustom('stat3Num', v); document.querySelectorAll('.hs-num').forEach(function(el, i){ if(i===2) el.textContent = v; }); }); });
api('rpk_stat3_lbl', function (s) { s.bind(function (v) { updateCustom('stat3Lbl', v); document.querySelectorAll('.hs-lbl').forEach(function(el, i){ if(i===2) el.textContent = v; }); }); });

/* ═══════════════════════════════════════════════════════
   CALCULATOR
═══════════════════════════════════════════════════════ */
api('rpk_calc_title', function (s) {
    s.bind(function (v) {
        updateCustom('calcTitle', v);
        var el = document.querySelector('.calc-title');
        if (el) el.textContent = v;
    });
});

api('rpk_default_cur', function (s) {
    s.bind(function (v) {
        updateCustom('defaultCurrency', v);
        var sel = document.getElementById('calc-from');
        if (sel) { sel.value = v; if (window.App) window.App.calcUpdate(); }
    });
});

/* ═══════════════════════════════════════════════════════
   AFFILIATE LINKS
═══════════════════════════════════════════════════════ */
['rpk_aff_wise','rpk_aff_wr','rpk_aff_remitly','rpk_aff_wu'].forEach(function (key) {
    api(key, function (s) {
        s.bind(function (v) {
            var map = { rpk_aff_wise:'wise', rpk_aff_wr:'worldremit', rpk_aff_remitly:'remitly', rpk_aff_wu:'westernunion' };
            if (window.RPK && window.RPK.aff) window.RPK.aff[map[key]] = v;
            reRender();
        });
    });
});

/* ═══════════════════════════════════════════════════════
   ABOUT PAGE
═══════════════════════════════════════════════════════ */
api('rpk_about_text1',  function(s){ s.bind(function(v){ updateCustom('aboutText1', v); }); });
api('rpk_about_text2',  function(s){ s.bind(function(v){ updateCustom('aboutText2', v); }); });
api('rpk_about_s1_num', function(s){ s.bind(function(v){ updateCustom('aboutStat1Num', v); }); });
api('rpk_about_s1_lbl', function(s){ s.bind(function(v){ updateCustom('aboutStat1Lbl', v); }); });
api('rpk_about_s2_num', function(s){ s.bind(function(v){ updateCustom('aboutStat2Num', v); }); });
api('rpk_about_s2_lbl', function(s){ s.bind(function(v){ updateCustom('aboutStat2Lbl', v); }); });
api('rpk_about_s3_num', function(s){ s.bind(function(v){ updateCustom('aboutStat3Num', v); }); });
api('rpk_about_s3_lbl', function(s){ s.bind(function(v){ updateCustom('aboutStat3Lbl', v); }); });
api('rpk_team1_name',   function(s){ s.bind(function(v){ updateCustom('teamName1', v); }); });
api('rpk_team1_role',   function(s){ s.bind(function(v){ updateCustom('teamRole1', v); }); });
api('rpk_team2_name',   function(s){ s.bind(function(v){ updateCustom('teamName2', v); }); });
api('rpk_team2_role',   function(s){ s.bind(function(v){ updateCustom('teamRole2', v); }); });
api('rpk_team3_name',   function(s){ s.bind(function(v){ updateCustom('teamName3', v); }); });
api('rpk_team3_role',   function(s){ s.bind(function(v){ updateCustom('teamRole3', v); }); });

/* ═══════════════════════════════════════════════════════
   CONTACT PAGE
═══════════════════════════════════════════════════════ */
api('rpk_contact_email',   function(s){ s.bind(function(v){ updateCustom('contactEmail', v); }); });
api('rpk_contact_city',    function(s){ s.bind(function(v){ updateCustom('contactCity', v); }); });
api('rpk_contact_partner', function(s){ s.bind(function(v){ updateCustom('contactPartner', v); }); });

/* ═══════════════════════════════════════════════════════
   NEWSLETTER
═══════════════════════════════════════════════════════ */
api('rpk_nl_title', function (s) {
    s.bind(function (v) {
        updateCustom('nlTitle', v);
        var el = document.querySelector('.nl-text h2');
        if (el) el.textContent = v;
    });
});
api('rpk_nl_subtitle', function (s) {
    s.bind(function (v) {
        updateCustom('nlSubtitle', v);
        var el = document.querySelector('.nl-text p');
        if (el) el.textContent = v;
    });
});
api('rpk_show_nl', function (s) {
    s.bind(function (v) {
        updateCustom('showNewsletter', v);
        var el = document.querySelector('.nl-section');
        if (el) el.style.display = v ? '' : 'none';
    });
});

/* ═══════════════════════════════════════════════════════
   SOCIAL MEDIA
═══════════════════════════════════════════════════════ */
api('rpk_facebook',  function(s){ s.bind(function(v){ updateCustom('facebookUrl', v); }); });
api('rpk_twitter',   function(s){ s.bind(function(v){ updateCustom('twitterUrl', v); }); });
api('rpk_linkedin',  function(s){ s.bind(function(v){ updateCustom('linkedinUrl', v); }); });
api('rpk_youtube',   function(s){ s.bind(function(v){ updateCustom('youtubeUrl', v); }); });
api('rpk_whatsapp',  function(s){ s.bind(function(v){ updateCustom('whatsappNum', v); }); });

/* ═══════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════ */
api('rpk_footer_tagline', function (s) {
    s.bind(function (v) {
        updateCustom('footerTagline', v);
        var el = document.querySelector('.footer-brand p');
        if (el) el.textContent = v;
    });
});

/* ═══════════════════════════════════════════════════════
   DISPLAY OPTIONS
═══════════════════════════════════════════════════════ */
api('rpk_show_trust', function (s) {
    s.bind(function (v) {
        updateCustom('showTrustBar', v);
        var el = document.querySelector('.trust-bar');
        if (el) el.style.display = v ? '' : 'none';
    });
});
api('rpk_show_scrolltop', function (s) {
    s.bind(function (v) {
        updateCustom('showScrollTop', v);
        var el = document.getElementById('rpk-stt');
        if (el) el.style.display = v ? '' : 'none';
    });
});
api('rpk_disclaimer', function (s) {
    s.bind(function (v) {
        updateCustom('disclaimer', v);
        document.querySelectorAll('.tbl-disc').forEach(function(el){ el.textContent = v; });
    });
});

/* ═══════════════════════════════════════════════════════
   RATE OVERRIDES
═══════════════════════════════════════════════════════ */
var rateKeys = ['wise_gbp_rate','wise_gbp_fee','wr_gbp_rate','wr_gbp_fee','remitly_gbp_rate','wu_gbp_rate','wu_gbp_fee'];
rateKeys.forEach(function (key) {
    api('rpk_rate_' + key, function (s) {
        s.bind(function () {
            // Re-load rates and re-render calc
            if (window.App) {
                setTimeout(function () { window.App.go(window.RPK ? window.RPK.page || 'home' : 'home'); }, 100);
            }
        });
    });
});

/* ═══════════════════════════════════════════════════════
   UTILITY: hex color to rgba
═══════════════════════════════════════════════════════ */
function hexToRGBA(hex, alpha) {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return hex;
    return 'rgba(' + parseInt(result[1],16) + ',' + parseInt(result[2],16) + ',' + parseInt(result[3],16) + ',' + alpha + ')';
}

}(jQuery));
