function toRad(degrees) {
  return degrees * Math.PI / 180;
}

function toDeg(radians) {
  return radians * 180 / Math.PI;
}

export function calculateSunriseSunset(latitude, longitude, date = new Date()) {
  const julianDay = date.getTime() / 86400000 + 2440587.5;
  const n = Math.floor(julianDay - 2451545.0 + 0.0008);
  const solarMeanAnomaly = (357.5291 + 0.98560028 * (n - longitude / 360)) % 360;
  const equationOfCenter = 1.9148 * Math.sin(toRad(solarMeanAnomaly))
    + 0.0200 * Math.sin(toRad(2 * solarMeanAnomaly))
    + 0.0003 * Math.sin(toRad(3 * solarMeanAnomaly));
  const eclipticLongitude = (solarMeanAnomaly + equationOfCenter + 180 + 102.9372) % 360;
  const transit = 2451545.0 + (n - longitude / 360)
    + 0.0053 * Math.sin(toRad(solarMeanAnomaly))
    - 0.0069 * Math.sin(toRad(2 * eclipticLongitude));
  const declination = Math.asin(Math.sin(toRad(eclipticLongitude)) * Math.sin(toRad(23.4397)));
  const hourAngleCosine = (
    Math.sin(toRad(-0.833))
    - Math.sin(toRad(latitude)) * Math.sin(declination)
  ) / (Math.cos(toRad(latitude)) * Math.cos(declination));

  if (hourAngleCosine < -1) return { type: 'midnight_sun' };
  if (hourAngleCosine > 1) return { type: 'polar_night' };

  const hourAngle = toDeg(Math.acos(hourAngleCosine));
  const toDate = julianDate => new Date((julianDate - 2440587.5) * 86400000);
  const sunrise = toDate(transit - hourAngle / 360);
  const sunset = toDate(transit + hourAngle / 360);

  return {
    type: 'normal',
    sunrise,
    sunset,
    solarNoon: toDate(transit),
    dayLength: (sunset.getTime() - sunrise.getTime()) / 60000,
  };
}

export function formatSolarDuration(minutes) {
  const rounded = Math.round(minutes);
  return `${Math.floor(rounded / 60)}h ${rounded % 60}m`;
}
