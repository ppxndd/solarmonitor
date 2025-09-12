import React, { useEffect, useState } from "react";
import styles from "./styles/display.module.css";
import TableDisplay from "~/components/TableDisplay";
import { useNavigate } from "react-router";
import { mockMeterId } from "~/mock/mockData";
import type { MeterInterface } from "~/components/interface";
import { DownloadMeterData, FetchMeterIds, fetchsMeters } from "~/api";

export default function Display() {
  const navigate = useNavigate();

  const [isShow, setIsShow] = useState(false);
  const [meters, setMeters] = useState<MeterInterface[] | []>([]);
  const [meterIds, setMeterIds] = useState<number[]>([]);
  const [selectedMeter, setSelectedMeter] = useState<number | "all">("all");

  const toggleShow = () => setIsShow((prev) => !prev);
  const handleClickBack = () => navigate(-1);

  const onSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    setSelectedMeter(value === "all" ? "all" : Number(value));
  };
  const onDownload = (meterId: number | "all") => {
    if (meterId === "all") {
      alert("Select Meter Id");
    } else {
      DownloadMeterData(meterId).catch(console.error);
    }
  };

  useEffect(() => {
    fetchsMeters(1, 10, selectedMeter)
      .then((res) => setMeters(res.data))
      .catch(console.error);
    FetchMeterIds().then(setMeterIds).catch(console.error);
  }, []);

  useEffect(() => {
    fetchsMeters(1, 10, selectedMeter)
      .then((res) => setMeters(res.data))
      .catch(console.error);
  }, [selectedMeter]);

  return (
    <div>
      <div className={styles.selector_wrap}>
        <p>Select Meter</p>
        <select
          className={styles.selector}
          onChange={(value) => onSelect(value)}>
          <option className={styles.option} value="all">
            All
          </option>
          {meterIds.map((meterId) => (
            <option className={styles.option} key={meterId} value={meterId}>
              meter {meterId}
            </option>
          ))}
        </select>
        <button className={styles.btn} onClick={toggleShow}>
          Load
        </button>
      </div>

      {isShow && (
        <TableDisplay
          onClose={() => setIsShow(false)}
          meters={meters}
          onDownload={() => onDownload(selectedMeter)}
        />
      )}

      <div>
        <button className={styles.btn} onClick={handleClickBack}>
          Back
        </button>
      </div>
    </div>
  );
}
