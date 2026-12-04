import { CircuitBoard, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { Lang } from '../data';

const copy = {
  vi: {
    heading: 'Mô phỏng cửa cuốn PLC',
    intro: 'Thử từng bước GRAFCET để xem cảm biến, công tắc hành trình và động cơ đổi trạng thái thế nào khi xe đi qua.',
    reset: 'Về bước đầu',
    table: 'Tín hiệu vào và ra',
    address: 'Địa chỉ',
    signal: 'Tín hiệu',
    value: 'Giá trị',
    sensor: ['Cảm biến siêu âm', 'Cảm biến quang', 'Hành trình trên', 'Hành trình dưới', 'Động cơ lên', 'Động cơ xuống'],
  },
  en: {
    heading: 'PLC Roller Door Demo',
    intro: 'Step through the GRAFCET sequence to see how sensors, limit switches, and motor outputs change as a vehicle passes.',
    reset: 'Reset',
    table: 'Inputs and outputs',
    address: 'Address',
    signal: 'Signal',
    value: 'Value',
    sensor: ['Ultrasonic sensor', 'Photoelectric sensor', 'Upper limit', 'Lower limit', 'Motor up', 'Motor down'],
  },
};

const addresses = ['0.00', '0.01', '0.02', '0.03', '100.00', '100.01'];
const steps = [
  {
    label: { vi: 'Cửa đóng', en: 'Door closed' },
    action: { vi: 'Xe đến gần', en: 'Vehicle approaches' },
    status: { vi: 'Cửa đóng hết. PLC chờ tín hiệu từ cảm biến siêu âm.', en: 'The door is fully closed. The PLC is waiting for the ultrasonic sensor.' },
    values: [0, 0, 0, 1, 0, 0],
  },
  {
    label: { vi: 'Đang mở', en: 'Opening' },
    action: { vi: 'Chạm hành trình trên', en: 'Reach upper limit' },
    status: { vi: 'Cảm biến siêu âm phát hiện xe. PLC bật động cơ kéo cửa lên.', en: 'The ultrasonic sensor detects the vehicle. The PLC starts the upward motor output.' },
    values: [1, 0, 0, 0, 1, 0],
  },
  {
    label: { vi: 'Chờ xe qua', en: 'Door open' },
    action: { vi: 'Xe che tia quang', en: 'Vehicle blocks beam' },
    status: { vi: 'Cửa mở hết và động cơ dừng. PLC chờ xe che cảm biến quang.', en: 'The door is fully open and the motor stops. The PLC waits for the vehicle to block the beam.' },
    values: [0, 0, 1, 0, 0, 0],
  },
  {
    label: { vi: 'Xe đang qua', en: 'Vehicle passing' },
    action: { vi: 'Xe rời tia quang', en: 'Vehicle clears beam' },
    status: { vi: 'Xe đang che tia quang. Cửa giữ trạng thái mở.', en: 'The vehicle is blocking the beam. The door stays open.' },
    values: [0, 1, 1, 0, 0, 0],
  },
  {
    label: { vi: 'Đang đóng', en: 'Closing' },
    action: { vi: 'Chạm hành trình dưới', en: 'Reach lower limit' },
    status: { vi: 'Tín hiệu quang chuyển từ 1 về 0. PLC bật động cơ kéo cửa xuống.', en: 'The photoelectric input changes from 1 to 0. The PLC starts the downward motor output.' },
    values: [0, 0, 0, 0, 0, 1],
  },
] as const;

export default function Telemetry({ lang }: { lang: Lang }) {
  const [current, setCurrent] = useState(0);
  const state = steps[current];
  const t = copy[lang];

  return (
    <section className="section demo-section" id="telemetry" tabIndex={-1} aria-labelledby="telemetry-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="telemetry-title">{t.heading}</h2>
          <p>{t.intro}</p>
        </div>
        <div className="demo">
          <div className="demo-controls">
            <p className="device"><CircuitBoard size={20} aria-hidden="true" /> Omron CJ1M</p>
            <ol className="step-list">
              {steps.map((step, index) => (
                <li key={step.label.en} aria-current={index === current ? 'step' : undefined}>
                  <span className="step-id">S{index}</span>
                  <span>{step.label[lang]}</span>
                </li>
              ))}
            </ol>
            <p className="step-description" role="status">{state.status[lang]}</p>
            <div className="demo-actions">
              <button className="button primary" type="button" onClick={() => setCurrent(step => (step + 1) % steps.length)}>
                {state.action[lang]}
              </button>
              <button className="button secondary" type="button" onClick={() => setCurrent(0)} disabled={current === 0}>
                <RotateCcw size={17} aria-hidden="true" />
                {t.reset}
              </button>
            </div>
          </div>
          <div className="signal-panel">
            <table>
              <caption>{t.table}</caption>
              <thead>
                <tr><th scope="col">{t.address}</th><th scope="col">{t.signal}</th><th scope="col">{t.value}</th></tr>
              </thead>
              <tbody>
                {addresses.map((address, index) => (
                  <tr key={address}>
                    <td className="address">{address}</td>
                    <th scope="row">{t.sensor[index]}</th>
                    <td><span className="signal-value" data-active={state.values[index] === 1}>{state.values[index]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
