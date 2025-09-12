export interface MeterInterface {
  id: number;
  meter_id: number;
  measurement_time: Date;
  volts_avg: number;
  current_sum: number;
  watt_sum: number;
  voltage_1: number;
  voltage_2: number;
  voltage_3: number;
  current_1: number;
  current_2: number;
  current_3: number;
  va_1: number;
  va_2: number;
  va_3: number;
  var_1: number;
  var_2: number;
  var_3: number;
  pf_1: number;
  pf_2: number;
  pf_3: number;
  energy_im: number;
  energy_ex: number;
  freq: number;
  created_at: Date;
}
