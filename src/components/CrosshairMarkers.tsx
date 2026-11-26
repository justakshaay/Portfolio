export function CrosshairMarkers() {
  return (
    <>
      <span className="crosshair-marker crosshair-marker--left" aria-hidden="true">
        <span className="crosshair-marker__glyph" />
      </span>
      <span className="crosshair-marker crosshair-marker--right" aria-hidden="true">
        <span className="crosshair-marker__glyph" />
      </span>
    </>
  );
}
