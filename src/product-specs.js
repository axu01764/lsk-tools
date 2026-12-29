export const specLabels = {
  manufacturerModel: 'Model', voltage: 'Voltage', torque: 'Maximum torque',
  drive: 'Drive size', chuck: 'Chuck size', torqueSettings: 'Torque settings',
  speed: 'No-load speed', rotationSpeed: 'Rotational speed', impactRate: 'Impact rate',
  discDiameter: 'Disc diameter', capacity: 'Battery capacity', power: 'Rated power'
};

export const productLabel = p => [p.name, p.manufacturerModel].filter(Boolean).join(' · ');
export const highlights = p => [p.voltage, p.torque, p.capacity, p.discDiameter, p.power].filter(Boolean).join(' · ');
