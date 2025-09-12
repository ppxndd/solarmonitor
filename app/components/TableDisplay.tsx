import type { MeterInterface } from "./interface";
import styles from "./styles/Table.module.css";

interface TableDisplayProps {
  onClose: () => void;
  onDownload: () => void;
  meters: MeterInterface[] | [];
}

export default function TableDisplay({
  onClose,
  onDownload,
  meters,
}: TableDisplayProps) {
  return (
    <>
      <div className={styles.wrap}>
        <div className={styles.table_wrap}>
          <table>
            <thead>
              <tr className={styles.header_wrap}>
                <th className={styles.header_table}>Meter ID</th>
                <th className={styles.header_table}>Measurement Time</th>
                <th className={styles.header_table}>Voltage Average</th>
                <th className={styles.header_table}>Total Current</th>
                <th className={styles.header_table}>Total Watt</th>
              </tr>
            </thead>
            <tbody>
              {meters.map((row) => (
                <tr key={row.id}>
                  <td className={styles.data_table}>{row.meter_id}</td>
                  <td className={styles.data_table}>
                    {new Date(row.measurement_time).toLocaleDateString()}{" "}
                    {new Date(row.measurement_time).toLocaleTimeString()}
                  </td>
                  <td className={styles.data_table}>{row.volts_avg}</td>
                  <td className={styles.data_table}>{row.current_sum}</td>
                  <td className={styles.data_table}>{row.watt_sum}</td>
                </tr>
              ))}
              <tr></tr>
              <tr>
                <td colSpan={5} className={styles.btn_wrap}>
                  <button
                    onClick={() => onClose()}
                    className={styles.close_btn}>
                    Close
                  </button>
                  <button className={styles.close_btn} onClick={onDownload}>
                    Download
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
