export const specLabels = {
  manufacturerModel: 'Model', voltage: 'Voltage', torque: 'Maximum torque',
  drive: 'Drive size', chuck: 'Chuck size', torqueSettings: 'Torque settings',
  speed: 'No-load speed', rotationSpeed: 'Rotational speed', impactRate: 'Impact rate',
  discDiameter: 'Disc diameter', capacity: 'Battery capacity', power: 'Rated power'
};

export const productLabel = p => [p.name, p.manufacturerModel].filter(Boolean).join(' · ');
export const packages = {
  'tool-only': 'Tool only (no battery)',
  'with-battery': 'Tool with battery'
};
export const supplyLabel = {
  cordless: 'Cordless · Tool only / with battery', ...packages,
  rated: 'Cordless · Battery capacity listed',
  pack: 'Battery pack', charger: 'Charger', adapter: 'Charger adapter',
  corded: 'Corded · AC power', storage: 'Tool storage'
};
export const highlights = p => {
  const d=p.details || {};
  return [p.voltage, p.torque, p.capacity, p.discDiameter, p.power, d.Energy, d['Output current'],d['Output voltage'],d['Maximum airflow'],d['Flow rate'],d['Impact energy'],d['Maximum power'],d['Maximum load'],d['Maximum lift'],d.Design,d['Light output'],d['Blade diameter'],d['Cutting capacity'],d['USB-C output'],d['Drive size'],p.speed,p.rotationSpeed].filter(Boolean).slice(0,3).join(' · ');
};
