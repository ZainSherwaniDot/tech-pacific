import styles from "./Vendors.module.css";

const vendors = [
  "NVIDIA",
  "Dell",
  "Lenovo",
  "xFusion",
  "Huawei",
  "H3C",
  "Supermicro",
  "Pure Storage",
  "NetApp",
];

export default function Vendors() {
  return (
    <div className={styles.vendors} id="vendors">
      <p>Vendor portfolio</p>

      <ul>
        {vendors.map((vendor) => (
          <li key={vendor}>{vendor}</li>
        ))}
      </ul>
    </div>
  );
}
