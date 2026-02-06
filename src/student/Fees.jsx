import styles from "./Fees.module.css"
export default function Fees() {
  return (
    <div className={styles.contentWrapper}>
      <div className={styles.card} style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#f8f9fe', borderBottom: '1px solid #eee' }}>
            <tr>
              <th style={{ padding: '20px' }}>Invoice</th>
              <th>Month</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody style={{ textAlign: 'center' }}>
            <tr style={{ borderBottom: '1px solid #f9f9f9' }}>
              <td style={{ padding: '20px' }}>#INV-001</td>
              <td>January 2026</td>
              <td>Rs. 5,000</td>
              <td><span style={{ padding: '5px 15px', background: '#e2fff3', color: '#27ae60', borderRadius: '20px', fontSize: '12px' }}>Paid</span></td>
            </tr>
            <tr>
              <td style={{ padding: '20px' }}>#INV-002</td>
              <td>February 2026</td>
              <td>Rs. 5,000</td>
              <td><span style={{ padding: '5px 15px', background: '#fff3e6', color: '#ffa500', borderRadius: '20px', fontSize: '12px' }}>Pending</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}