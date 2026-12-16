
        const menuToggle = document.querySelector(".menu-toggle");
        const siteNavigation = document.getElementById("site-navigation");

        if ("IntersectionObserver" in window) {
            const revealTargets = document.querySelectorAll("body > section, body > footer");
            const revealObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            revealTargets.forEach(function(target) {
                target.classList.add("scroll-reveal");
                revealObserver.observe(target);
            });
        }

        const destinationSlider = document.querySelector(".destinos-slider");
        const destinationTrack = destinationSlider.querySelector(".destinos-track");
        const destinationGroup = destinationTrack.querySelector(".destinos-grupo");
        const destinationCards = destinationGroup.querySelectorAll(".destino-card");

        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const duplicateGroup = destinationGroup.cloneNode(true);
            duplicateGroup.setAttribute("aria-hidden", "true");
            duplicateGroup.querySelectorAll(".destino-card").forEach(function(card) {
                card.tabIndex = -1;
            });
            destinationTrack.appendChild(duplicateGroup);
            destinationSlider.classList.add("is-sliding");
        }

        let isMouseHoveringCard = false;
        let isTouchPaused = false;
        let isKeyboardFocused = false;
        let lastPointerType = null;

        function updateDestinationSliderState() {
            destinationSlider.classList.toggle(
                "is-paused",
                isMouseHoveringCard || isTouchPaused || isKeyboardFocused
            );
        }

        destinationTrack.querySelectorAll(".destino-card").forEach(function(card) {
            card.addEventListener("pointerdown", function(event) {
                lastPointerType = event.pointerType;
            });
            card.addEventListener("pointerenter", function(event) {
                if (event.pointerType === "mouse") {
                    isMouseHoveringCard = true;
                    updateDestinationSliderState();
                }
            });
            card.addEventListener("pointerleave", function(event) {
                if (event.pointerType === "mouse") {
                    isMouseHoveringCard = false;
                    updateDestinationSliderState();
                }
            });
            card.addEventListener("focus", function() {
                if (card.matches(":focus-visible")) {
                    isKeyboardFocused = true;
                    updateDestinationSliderState();
                }
            });
            card.addEventListener("blur", function() {
                requestAnimationFrame(function() {
                    isKeyboardFocused = Boolean(destinationTrack.querySelector(".destino-card:focus-visible"));
                    updateDestinationSliderState();
                });
            });
            card.addEventListener("click", function() {
                const selectedIndex = card.dataset.destinationIndex;
                if (lastPointerType === "touch") {
                    isTouchPaused = !isTouchPaused;
                    updateDestinationSliderState();
                }
                destinationTrack.querySelectorAll(".destino-card").forEach(function(destinationCard) {
                    destinationCard.setAttribute(
                        "aria-pressed",
                        String(destinationCard.dataset.destinationIndex === selectedIndex)
                    );
                });
            });
        });

        const quoteForm = document.querySelector(".orcamento-form");
        const quoteSteps = Array.from(quoteForm.querySelectorAll(".orcamento-etapa"));
        const quoteProgress = Array.from(quoteForm.querySelectorAll(".orcamento-progresso li"));
        let activeQuoteStep = 0;

        function showQuoteStep(stepIndex, moveFocus) {
            activeQuoteStep = stepIndex;

            quoteSteps.forEach(function(step, index) {
                step.hidden = index !== stepIndex;
                step.setAttribute("aria-hidden", String(index !== stepIndex));
            });

            quoteProgress.forEach(function(item, index) {
                item.classList.toggle("is-current", index === stepIndex);
                item.classList.toggle("is-complete", index < stepIndex);
                if (index === stepIndex) {
                    item.setAttribute("aria-current", "step");
                } else {
                    item.removeAttribute("aria-current");
                }
            });

            if (moveFocus) {
                quoteSteps[stepIndex].querySelector("h4").focus();
            }
        }

        function validateQuoteStep(step) {
            const invalidField = Array.from(step.querySelectorAll("input, select, textarea"))
                .find(function(field) {
                    return !field.checkValidity();
                });

            if (invalidField) {
                invalidField.reportValidity();
                return false;
            }
            return true;
        }

        quoteForm.querySelectorAll("[data-next-step]").forEach(function(button) {
            button.addEventListener("click", function() {
                if (validateQuoteStep(quoteSteps[activeQuoteStep])) {
                    showQuoteStep(activeQuoteStep + 1, true);
                }
            });
        });

        quoteForm.querySelectorAll("[data-previous-step]").forEach(function(button) {
            button.addEventListener("click", function() {
                showQuoteStep(activeQuoteStep - 1, true);
            });
        });

        quoteForm.addEventListener("submit", function(event) {
            event.preventDefault();
            if (validateQuoteStep(quoteSteps[activeQuoteStep])) {
                alert("Orçamento solicitado com sucesso! Entraremos em contato em breve.");
            }
        });

        showQuoteStep(0, false);

        menuToggle.addEventListener("click", function() {
            const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!isExpanded));
            menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
            siteNavigation.classList.toggle("is-open", !isExpanded);
        });

        siteNavigation.addEventListener("click", function(event) {
            if (event.target.closest("a")) {
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menu");
                siteNavigation.classList.remove("is-open");
            }
        });


function openYear(evt, year) {
                // Declare all variables
                var i, tabcontent, tablinks;

                // Get all elements with class="tabcontent" and hide them
                tabcontent = document.getElementsByClassName("tabcontent");
                for (i = 0; i < tabcontent.length; i++) {
                    tabcontent[i].style.display = "none";
                }

                // Get all elements with class="tablinks" and remove the class "active"
                tablinks = document.getElementsByClassName("tablinks");
                for (i = 0; i < tablinks.length; i++) {
                    tablinks[i].className = tablinks[i].className.replace(" active", "");
                }

                // Show the current tab, and add an "active" class to the button that opened the tab
                document.getElementById(year).style.display = "block";
                evt.currentTarget.className += " active";
            }
            // Get the element with id="defaultOpen" and click on it
            document.getElementById("defaultOpen").click();

