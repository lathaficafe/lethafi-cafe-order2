"use client";

import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { X, User, Phone, MapPin, Navigation, Info, ShoppingBag, Loader2, CheckCircle, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { supabase } from "../../utils/supabase";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cart, subtotal, packagingFee, total, clearCart } = useCart();

  // Form Fields State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  
  // Geolocation states
  const [locationType, setLocationType] = useState<"gps" | "manual" | null>(null);
  const [gpsCoords, setGpsCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [gpsMapsLink, setGpsMapsLink] = useState<string | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  // Manual Address fields
  const [houseNumber, setHouseNumber] = useState("");
  const [streetArea, setStreetArea] = useState("");
  const [landmark, setLandmark] = useState("");

  // UX states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Validate phone number - digits only, exactly 10 digits
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, ""); // Keep only digits
    setPhone(val.slice(0, 10)); // Max 10 digits
  };

  const isPhoneValid = phone.length === 10;
  const isNameValid = name.trim().length > 0;
  
  const isManualValid =
    houseNumber.trim().length > 0 &&
    streetArea.trim().length > 0;

  const isLocationValid = locationType === "gps" ? !!gpsCoords : (locationType === "manual" ? isManualValid : false);

  const isFormValid = isNameValid && isPhoneValid && isLocationValid;

  const triggerConfetti = () => {
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.8 },
        colors: ["#FFB000", "#FF8C00", "#FFFFFF"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.8 },
        colors: ["#FFB000", "#FF8C00", "#FFFFFF"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  // Capture GPS coords
  const handleGetGPSLocation = () => {
    setGpsLoading(true);
    setGpsError(null);
    if (!navigator.geolocation) {
      setGpsError("Geolocation is not supported by your browser.");
      setGpsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setGpsCoords({ latitude, longitude });
        setGpsMapsLink(`https://www.google.com/maps?q=${latitude},${longitude}`);
        setLocationType("gps");
        setGpsLoading(false);
      },
      (error) => {
        let msg = "Failed to detect location.";
        if (error.code === error.PERMISSION_DENIED) {
          msg = "Location permission denied. Please allow browser location access.";
        }
        setGpsError(msg);
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const getManualFormattedAddress = () => {
    return `${houseNumber}, ${streetArea}${landmark ? ", " + landmark : ""}`;
  };

  const getManualMapsLink = () => {
    const query = getManualFormattedAddress();
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const formattedItems = cart.map(item => {
        const addonPrice = item.addons.reduce((sum, a) => sum + a.price, 0);
        const itemPrice = item.product.price + addonPrice;
        const addonNames = item.addons.map(a => a.name).join(", ");
        const nameWithAddons = addonNames ? `${item.product.name} (${addonNames})` : item.product.name;
        return {
          name: nameWithAddons,
          quantity: item.quantity,
          price: itemPrice
        };
      });

      const orderSummary = formattedItems.map(item => `${item.quantity}x ${item.name}`).join(", ");

      const { data, error } = await supabase
        .from("orders")
        .insert({
          customer_name: name,
          phone: phone,
          items: formattedItems,
          order_summary: orderSummary,
          subtotal: subtotal,
          packaging: packagingFee,
          total: total,
          location_type: locationType,
          latitude: gpsCoords?.latitude || null,
          longitude: gpsCoords?.longitude || null,
          manual_address: locationType === "manual" ? getManualFormattedAddress() : null,
          maps_link: locationType === "gps" ? gpsMapsLink : getManualMapsLink(),
          order_status: "Pending",
          payment_status: "pending"
        })
        .select("id")
        .single();

      if (error) {
        throw error;
      }

      if (data) {
        setOrderId(data.id.toString());
        triggerConfetti();
        clearCart();
      } else {
        throw new Error("No data returned from order creation.");
      }
    } catch (err: any) {
      console.error("Supabase order submission error:", err);
      setSubmitError(err.message || "Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessClose = () => {
    setOrderId(null);
    setName("");
    setPhone("");
    setLocationType(null);
    setGpsCoords(null);
    setGpsMapsLink(null);
    setGpsError(null);
    setHouseNumber("");
    setStreetArea("");
    setLandmark("");
    setSubmitError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={orderId ? handleSuccessClose : onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Content Panel */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 26, stiffness: 220 }}
            className="relative z-10 w-full sm:max-w-2xl bg-[#181818] border-t sm:border border-[#2A2A2A] rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col max-h-[92vh] sm:max-h-[85vh]"
          >
            {/* Header Section */}
            <div className="px-6 py-5 border-b border-[#2A2A2A] flex items-center justify-between shrink-0 bg-[#101010]">
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-5 h-5 text-[#FFB000]" />
                <h2 className="font-heading text-lg font-bold text-white tracking-wide">
                  {orderId ? "Order Placed Successfully" : "Delivery Details"}
                </h2>
              </div>
              <button
                onClick={orderId ? handleSuccessClose : onClose}
                className="p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-standard cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Loading / Submitting State screen */}
            {isSubmitting ? (
              <div className="flex-1 p-8 flex flex-col items-center justify-center space-y-6">
                <Loader2 className="w-12 h-12 text-[#FFB000] animate-spin stroke-[2.5px]" />
                <div className="text-center space-y-2">
                  <h3 className="font-heading text-xl font-bold text-white">Placing Your Order...</h3>
                  <p className="font-body text-xs text-gray-500 max-w-xs leading-relaxed">
                    Connecting to the Lethafi Cafe kitchen. Please hold on while we register your order coordinates.
                  </p>
                </div>
              </div>
            ) : orderId ? (
              /* Success Confirmation Screen */
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.15)] animate-bounce">
                    <CheckCircle className="w-8 h-8 stroke-[2.5px]" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-2xl font-bold text-white tracking-wide">Thank You for Your Order!</h3>
                    <p className="text-xs text-gray-500">Order ID: <span className="text-[#FFB000] font-bold">#{orderId}</span></p>
                  </div>
                </div>

                {/* Customer and Delivery coordinates info card */}
                <div className="bg-[#121212] border border-[#2A2A2A] rounded-[24px] p-5 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-[#2A2A2A] pb-2">
                    Delivery Summary
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <span className="text-gray-500 block">Customer Name</span>
                      <span className="text-white font-bold text-sm">{name}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-gray-500 block">WhatsApp Contact</span>
                      <span className="text-white font-bold text-sm">{phone}</span>
                    </div>
                  </div>

                  <div className="text-xs space-y-1.5 pt-2 border-t border-[#2A2A2A]">
                    <span className="text-gray-500 block">Delivery Location</span>
                    {locationType === "gps" ? (
                      <div className="space-y-2">
                        <span className="text-white font-semibold flex items-center space-x-1">
                          <span>📍 Coordinates: {gpsCoords?.latitude.toFixed(6)}, {gpsCoords?.longitude.toFixed(6)}</span>
                        </span>
                        {gpsMapsLink && (
                          <a
                            href={gpsMapsLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#FFB000] hover:underline"
                          >
                            <span>Open GPS Location in Google Maps →</span>
                          </a>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-white leading-relaxed font-semibold">
                          {getManualFormattedAddress()}
                        </p>
                        <a
                          href={getManualMapsLink()}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#FFB000] hover:underline"
                        >
                          <span>View Address in Google Maps →</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Continue actions */}
                <button
                  onClick={handleSuccessClose}
                  className="w-full py-4 btn-glow-gradient rounded-full text-sm font-bold shadow-premium cursor-pointer text-black"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              /* Core Form Screen */
              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto flex flex-col">
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <User className="w-3.5 h-3.5 text-[#FFB000]" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-[#202020] border border-[#2A2A2A] rounded-full px-5 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB000] transition-standard focus:ring-1 focus:ring-[#FFB000]"
                    />
                  </div>

                  {/* Phone field with strict WhatsApp validation */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#FFB000]" />
                      <span>WhatsApp Phone Number *</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={handlePhoneChange}
                      placeholder="10-digit mobile number"
                      className={`w-full bg-[#202020] border ${
                        phone.length > 0 && phone.length < 10 ? "border-red-500/50" : "border-[#2A2A2A]"
                      } rounded-full px-5 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB000] transition-standard focus:ring-1 focus:ring-[#FFB000]`}
                    />
                    {phone.length > 0 && phone.length < 10 && (
                      <p className="text-[10px] text-red-500 font-bold flex items-center space-x-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Please enter a valid 10-digit WhatsApp number.</span>
                      </p>
                    )}
                  </div>

                  {/* Geolocation Section */}
                  <div className="space-y-3.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#FFB000]" />
                      <span>Delivery Location *</span>
                    </label>

                    {/* Geolocation panel toggle state */}
                    {locationType === null ? (
                      <div className="bg-[#202020] border border-[#2A2A2A] rounded-[24px] p-6 text-center space-y-4 shadow-inner">
                        <div className="w-12 h-12 rounded-full bg-[#181818] border border-[#2A2A2A] flex items-center justify-center mx-auto text-[#FFB000]">
                          <Navigation className="w-5 h-5" />
                        </div>
                        <div className="space-y-1.5">
                          <h4 className="font-heading text-sm font-bold text-white">One-Click Location Capture</h4>
                          <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                            Allow location access to automatically detect your delivery location.
                          </p>
                        </div>

                        {/* Location Action buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={handleGetGPSLocation}
                            disabled={gpsLoading}
                            className="w-full sm:w-auto px-6 py-2.5 bg-[#FFB000] hover:bg-[#FF8C00] text-black text-xs font-bold rounded-full transition-standard flex items-center justify-center space-x-2 shadow-premium cursor-pointer disabled:opacity-50"
                          >
                            {gpsLoading ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Locating...</span>
                              </>
                            ) : (
                              <>
                                <Navigation className="w-3.5 h-3.5" />
                                <span>Use Current Location</span>
                              </>
                            )}
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => setLocationType("manual")}
                            className="w-full sm:w-auto px-6 py-2.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-[#2A2A2A] text-xs font-bold rounded-full transition-standard cursor-pointer"
                          >
                            Enter Location Manually
                          </button>
                        </div>

                        {gpsError && (
                          <p className="text-[10px] text-red-500 font-bold flex items-center justify-center space-x-1 pt-1.5">
                            <AlertTriangle className="w-3 h-3" />
                            <span>{gpsError}</span>
                          </p>
                        )}
                      </div>
                    ) : locationType === "gps" && gpsCoords ? (
                      /* GPS success state display */
                      <div className="bg-green-500/5 border border-green-500/20 rounded-[24px] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-start space-x-3">
                          <div className="w-9 h-9 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500 shrink-0 mt-0.5">
                            <CheckCircle className="w-4.5 h-4.5" />
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-white block">📍 GPS Location Captured</span>
                            <span className="text-[11px] text-gray-500">
                              Lat: {gpsCoords.latitude.toFixed(6)}, Lon: {gpsCoords.longitude.toFixed(6)}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 shrink-0">
                          {gpsMapsLink && (
                            <a
                              href={gpsMapsLink}
                              target="_blank"
                              rel="noreferrer"
                              className="px-4 py-2 bg-white/5 hover:bg-white/10 text-xs font-bold rounded-full border border-white/5 text-gray-300 hover:text-white transition-standard"
                            >
                              Test Map Link
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setLocationType(null);
                              setGpsCoords(null);
                              setGpsMapsLink(null);
                            }}
                            className="px-4 py-2 text-xs font-bold rounded-full text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-standard cursor-pointer"
                          >
                            Clear
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Manual Entry form fields */
                      <div className="bg-[#202020] border border-[#2A2A2A] rounded-[24px] p-6 space-y-4">
                        <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2">
                          <h4 className="text-xs font-bold text-white">Manual Delivery Address</h4>
                          <button
                            type="button"
                            onClick={() => {
                              setLocationType(null);
                              setHouseNumber("");
                              setStreetArea("");
                              setLandmark("");
                            }}
                            className="text-[10px] font-bold text-[#FFB000] hover:underline"
                          >
                            Back to GPS Capture
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                              House / Flat / Block No *
                            </label>
                            <input
                              type="text"
                              required
                              value={houseNumber}
                              onChange={(e) => setHouseNumber(e.target.value)}
                              placeholder="e.g. Flat 302, Royal Residency"
                              className="w-full bg-[#181818] border border-[#2A2A2A] rounded-full px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#FFB000]"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                              Street / Layout / Area *
                            </label>
                            <input
                              type="text"
                              required
                              value={streetArea}
                              onChange={(e) => setStreetArea(e.target.value)}
                              placeholder="e.g. 5th Main, 2nd Stage HSR"
                              className="w-full bg-[#181818] border border-[#2A2A2A] rounded-full px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#FFB000]"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                            Nearest Landmark (Optional)
                          </label>
                          <input
                            type="text"
                            value={landmark}
                            onChange={(e) => setLandmark(e.target.value)}
                            placeholder="e.g. Near HDFC Bank ATM"
                            className="w-full bg-[#181818] border border-[#2A2A2A] rounded-full px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#FFB000]"
                          />
                        </div>

                        {/* City and pincode inputs removed */}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Actions footer */}
                <div className="bg-[#101010] border-t border-[#2A2A2A] p-6 space-y-5 mt-auto shrink-0 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
                  {/* Prices breakdown */}
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span className="text-white font-semibold">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Packaging Charge (₹5/item)</span>
                      <span className="text-white font-semibold">₹{packagingFee}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-white pt-2.5 border-t border-[#2A2A2A]">
                      <span>Grand Total</span>
                      <span className="text-[#FFB000] text-xl font-black">₹{total}</span>
                    </div>
                  </div>

                  {/* Place Order button (Disabled unless valid) */}
                  <button
                    type="submit"
                    disabled={!isFormValid || cart.length === 0}
                    className="w-full py-4 btn-glow-gradient rounded-full text-sm font-bold text-black shadow-premium flex items-center justify-center space-x-2 transition-all duration-300 disabled:opacity-40 disabled:hover:shadow-none cursor-pointer"
                  >
                    <ShoppingBag className="w-4.5 h-4.5 stroke-[2.5px]" />
                    <span>Place Order</span>
                  </button>

                  {submitError && (
                    <div className="text-xs text-red-500 font-bold flex items-center justify-center space-x-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Form validity checks indicator */}
                  {!isFormValid && cart.length > 0 && (
                    <div className="text-[10px] text-gray-500 font-semibold tracking-wide uppercase text-center">
                      Please enter your name, 10-digit phone, and choose a delivery location
                    </div>
                  )}
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default CheckoutModal;
