const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function fetchsMeters(
  page = 1,
  limit = 10,
  meterId: number | "all"
) {
  let url = `${API_BASE_URL}/meters?page=${page}&limit=${limit}`;

  if (meterId != "all") {
    url += `&meterId=${meterId}`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch meters");
  return res.json();
}

export async function FetchMeterIds() {
  const res = await fetch(`${API_BASE_URL}/meters/meter_id`);
  if (!res.ok) throw new Error("Failed to fetch meter IDs");
  return res.json();
}

export async function DownloadMeterData(meterId: number) {
  const res = await fetch(`${API_BASE_URL}/meters/download?meterId=${meterId}`);

  if (!res.ok) throw new Error("Failed to download");

  const blob = await res.blob();

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `meter_data_${Date.now()}.csv`;
  document.body.appendChild(a);
  a.click();

  a.remove();
  window.URL.revokeObjectURL(url);
}
