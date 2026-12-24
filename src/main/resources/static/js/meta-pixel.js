// HONK Limousine Service - Meta Event Tracking
// Meta Pixel ID: 1982677076036119

(function () {
    "use strict";

    const trackedEvents = new Set();

    function track(eventName, params = {}, eventId = null) {

        if (typeof window.fbq !== "function") {
            return false;
        }

        const key = eventName + ":" + eventId;

        if (eventId && trackedEvents.has(key)) {
            return false;
        }

        if (eventId) {
            window.fbq("track", eventName, params, {
                eventID: String(eventId)
            });

            trackedEvents.add(key);
        } else {
            window.fbq("track", eventName, params);
        }

        return true;
    }

    window.HonkPixel = {

        // Fleet and service page tracking
        viewContent: function (serviceName) {
            track("ViewContent", {
                content_name: serviceName,
                content_category: "Limousine Service"
            });
        },

        // Successful booking enquiry
        lead: function (enquiryId) {
            if (!enquiryId) return false;

            return track("Lead", {
                content_name: "HONK Booking Enquiry",
                content_category: "Chauffeur Service"
            }, "lead-" + enquiryId);
        },

        // Contact tracking
        contact: function (method) {
            track("Contact", {
                contact_method: method
            });
        },

        // Confirmed reservation
        schedule: function (bookingId) {
            if (!bookingId) return false;

            return track("Schedule", {
                content_name: "HONK Reservation"
            }, "booking-" + bookingId);
        },

        // Successful payment
        purchase: function (paymentId, amount) {
            const value = Number(amount);

            if (!paymentId ||
                !Number.isFinite(value) ||
                value <= 0) {
                return false;
            }

            return track("Purchase", {
                content_name: "HONK Limousine Booking",
                value: value,
                currency: "USD"
            }, "payment-" + paymentId);
        }
    };

    // Automatic contact click tracking
    document.addEventListener("click", function (event) {

        const link = event.target.closest("a[href]");
        if (!link) return;

        const href = link.getAttribute("href") || "";

        if (href.startsWith("tel:")) {
            window.HonkPixel.contact("Phone");
        }

        else if (href.startsWith("mailto:")) {
            window.HonkPixel.contact("Email");
        }

        else if (
            href.startsWith("https://wa.me/") ||
            href.startsWith("https://api.whatsapp.com/") ||
            href.startsWith("whatsapp:")
        ) {
            window.HonkPixel.contact("WhatsApp");
        }

    });

})();
