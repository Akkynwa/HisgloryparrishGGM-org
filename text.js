
            !function(o, c) {
                var n = c.documentElement
                  , t = " w-mod-";
                n.className += t + "js",
                ("ontouchstart"in o || o.DocumentTouch && c instanceof DocumentTouch) && (n.className += t + "touch")
            }(window, document);
            
            window.dataLayer = window.dataLayer || [];
            function gtag() {
                dataLayer.push(arguments);
            }
            gtag('js', new Date());
            gtag('set', 'developer_id.dZGVlNj', true);
            gtag('config', 'G-3QD7Z705PM');

                Webflow.push(function() {
                    $('.copyright-year').text(new Date().getFullYear());
                });
            
                $('[data-click="accordion"]').click(function() {
                    if (!$(this).is('.open')) {
                        $('[data-click="accordion"].open').each( (i, item) => {
                            item.click();
                        }
                        );
                        $(this).addClass('open');
                    } else {
                        $(this).removeClass('open');
                    }
                });

                function showhide() {
                    var d = new Date();
                    var s = document.getElementById(+d.getDay());
                    s.style.display = (s.style.display == 'block') ? 'none' : 'flex';
                }
                showhide();