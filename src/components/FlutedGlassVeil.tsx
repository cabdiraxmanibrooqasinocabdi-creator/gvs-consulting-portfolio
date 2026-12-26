"use client";

/**
 * Architectural vertical fluted-glass optical refraction veil for the far edge
 * of the full-bleed cinema Hero (inspired by 21st.dev Paper Shaders: Fluted Glass).
 * Purely decorative, pointer-transparent, and masked away from foreground copy.
 */
export function FlutedGlassVeil() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 z-[2] hidden w-[34%] lg:block"
      style={{
        maskImage:
          "linear-gradient(to left, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage:
          "linear-gradient(to left, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 100%)",
        backdropFilter: "blur(5px)",
        WebkitBackdropFilter: "blur(5px)",
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(246,246,244,0.09) 0px, rgba(246,246,244,0.02) 7px, rgba(13,14,16,0.18) 14px, rgba(246,246,244,0.06) 22px)",
      }}
    />
  );
}
