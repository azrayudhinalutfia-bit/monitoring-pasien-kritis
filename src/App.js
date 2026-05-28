import React, { useEffect, useState } from "react";
import {
  HeartPulse,
  Thermometer,
  Bell,
  Activity,
  BedDouble,
  UserRound,
  ShieldAlert,
  Stethoscope,
  Siren,
  Heart,
} from "lucide-react";

const dummyData = [
  {
    time: "08:00",
    hr: 92,
    bp: "118/76",
    map: 90,
    rr: 20,
    spo2: 98,
    temp: 37.5,
    ews: 2,
    status: "stable",
  },
  {
    time: "09:00",
    hr: 98,
    bp: "110/72",
    map: 84,
    rr: 22,
    spo2: 97,
    temp: 37.8,
    ews: 3,
    status: "stable",
  },
  {
    time: "10:00",
    hr: 108,
    bp: "102/68",
    map: 79,
    rr: 24,
    spo2: 96,
    temp: 38.2,
    ews: 5,
    status: "warning",
  },
  {
    time: "11:00",
    hr: 118,
    bp: "94/60",
    map: 71,
    rr: 28,
    spo2: 94,
    temp: 38.5,
    ews: 7,
    status: "warning",
  },
  {
    time: "12:00",
    hr: 126,
    bp: "86/54",
    map: 65,
    rr: 30,
    spo2: 92,
    temp: 38.7,
    ews: 8,
    status: "high",
  },
  {
    time: "13:00",
    hr: 135,
    bp: "78/48",
    map: 58,
    rr: 32,
    spo2: 90,
    temp: 39.0,
    ews: 10,
    status: "critical",
  },
  {
    time: "14:00",
    hr: 142,
    bp: "70/42",
    map: 51,
    rr: 34,
    spo2: 88,
    temp: 39.2,
    ews: 12,
    status: "critical",
  },
];

export default function ICUDashboard() {
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(new Date());

  const patient = dummyData[index];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % dummyData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const clock = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    if (patient.status === "critical") {
      const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
      );
      audio.play();
    }
  }, [patient]);

  const statusConfig = {
    stable: {
      bg: "from-green-500/80 to-green-800/40",
      border: "border-green-400",
      text: "text-green-300",
      title: "STABIL",
      desc: "KONDISI PASIEN DALAM BATAS NORMAL",
    },
    warning: {
      bg: "from-yellow-500/80 to-yellow-800/40",
      border: "border-yellow-400",
      text: "text-yellow-200",
      title: "WASPADA",
      desc: "PASIEN MEMERLUKAN OBSERVASI KETAT",
    },
    high: {
      bg: "from-orange-500/80 to-orange-800/40",
      border: "border-orange-400",
      text: "text-orange-200",
      title: "RISIKO TINGGI",
      desc: "RISIKO PERBURUKAN HEMODINAMIK",
    },
    critical: {
      bg: "from-red-600/90 to-red-950/60",
      border: "border-red-500",
      text: "text-red-200",
      title: "KRITIS",
      desc: "PERBURUKAN HEMODINAMIK TERDETEKSI",
    },
  };

  const current = statusConfig[patient.status];

  const VitalCard = ({
    title,
    value,
    unit,
    icon,
    color,
    normal,
  }) => (
    <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-5 shadow-lg shadow-cyan-500/10">
      <div className="flex justify-between items-center mb-3">
        <p className="text-slate-400 text-sm">{title}</p>
        <div className={color}>{icon}</div>
      </div>

      <h2 className={`text-4xl font-bold ${color}`}>
        {value}
      </h2>

      <p className="text-slate-500 text-xs mt-2">
        Normal: {normal}
      </p>

      <p className="text-slate-300 text-sm">{unit}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#06121f] text-white p-6 font-sans">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl font-black text-cyan-400 tracking-widest">
            ICU EARLY WARNING DASHBOARD
          </h1>

          <p className="text-slate-400 mt-2">
            Monitoring Pasien Secara Real-time
          </p>
        </div>

        <div className="text-right mt-4 lg:mt-0">
          <p className="text-3xl font-bold text-cyan-300">
            {time.toLocaleTimeString()}
          </p>

          <p className="text-slate-400">
            {time.toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* SIDEBAR */}
        <div className="bg-slate-950 border border-cyan-500/30 rounded-2xl p-5">
          <h2 className="text-xl font-bold text-cyan-400 mb-5">
            INFORMASI PASIEN
          </h2>

          <div className="space-y-5 text-sm">
            <InfoItem
              icon={<UserRound />}
              label="Nama"
              value="Tn. Ahn Juhoon"
            />

            <InfoItem
              icon={<Heart />}
              label="Umur"
              value="58 Tahun"
            />

            <InfoItem
              icon={<BedDouble />}
              label="Bed"
              value="ICU Bed 03"
            />

            <InfoItem
              icon={<ShieldAlert />}
              label="Diagnosa"
              value="Sepsis + Pneumonia"
            />

            <InfoItem
              icon={<Stethoscope />}
              label="Dokter"
              value="dr. Martin Edward, Sp.An"
            />

            <InfoItem
              icon={<Bell />}
              label="Perawat"
              value="Ns. Chao James"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div className="lg:col-span-3 space-y-6">
          {/* STATUS */}
          <div
            className={`bg-gradient-to-r ${current.bg} border ${current.border} rounded-2xl p-6`}
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className={`text-4xl font-black ${current.text}`}>
                  {current.title}
                </h2>

                <p className="mt-2 text-white/80">
                  {current.desc}
                </p>
              </div>

              <div className="text-center">
                <p className="text-sm text-slate-200">
                  EARLY WARNING SCORE
                </p>

                <h1 className="text-6xl font-black">
                  {patient.ews}
                </h1>
              </div>
            </div>
          </div>

          {/* ALERT */}
          {patient.status === "critical" && (
            <div className="bg-red-950 border border-red-500 rounded-2xl p-5 animate-pulse">
              <div className="flex items-center gap-3">
                <Siren className="text-red-400 w-8 h-8" />

                <div>
                  <h2 className="font-bold text-red-300 text-lg">
                    WARNING: HEMODYNAMIC DETERIORATION
                  </h2>

                  <p className="text-red-200 text-sm">
                    Aktivasi code blue dan lakukan resusitasi segera
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* VITAL SIGNS */}
          <div className="grid md:grid-cols-3 gap-5">
            <VitalCard
              title="Heart Rate"
              value={patient.hr}
              unit="BPM"
              normal="60 - 100"
              color="text-pink-400"
              icon={<HeartPulse />}
            />

            <VitalCard
              title="Blood Pressure"
              value={patient.bp}
              unit="mmHg"
              normal="90/60 - 120/80"
              color="text-cyan-400"
              icon={<Activity />}
            />

            <VitalCard
              title="MAP"
              value={patient.map}
              unit="mmHg"
              normal="70 - 100"
              color="text-yellow-400"
              icon={<Activity />}
            />

            <VitalCard
              title="Respiratory Rate"
              value={patient.rr}
              unit="x/min"
              normal="12 - 20"
              color="text-blue-400"
              icon={<Bell />}
            />

            <VitalCard
              title="SpO2"
              value={patient.spo2}
              unit="%"
              normal="95 - 100"
              color="text-green-400"
              icon={<Heart />}
            />

            <VitalCard
              title="Temperature"
              value={patient.temp}
              unit="°C"
              normal="36.5 - 37.5"
              color="text-red-400"
              icon={<Thermometer />}
            />
          </div>

          {/* RECOMMENDATION */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-slate-950 border border-cyan-500/30 rounded-2xl p-5">
              <h2 className="text-xl font-bold text-cyan-400 mb-4">
                REKOMENDASI TINDAKAN
              </h2>

              <div className="space-y-3 text-sm">
                {patient.status === "stable" && (
                  <>
                    <p>✅ Monitor tanda vital</p>
                    <p>✅ Observasi berkala</p>
                    <p>✅ Pertahankan terapi</p>
                  </>
                )}

                {patient.status === "warning" && (
                  <>
                    <p>⚠ Observasi ketat</p>
                    <p>⚠ Evaluasi dokter</p>
                    <p>⚠ Monitor perfusi</p>
                  </>
                )}

                {patient.status === "high" && (
                  <>
                    <p>🟠 Persiapan vasopressor</p>
                    <p>🟠 Monitoring invasif</p>
                    <p>🟠 Evaluasi ICU intensif</p>
                  </>
                )}

                {patient.status === "critical" && (
                  <>
                    <p>🚨 Aktivasi code blue</p>
                    <p>🚨 Resusitasi segera</p>
                    <p>🚨 Persiapan ventilator</p>
                  </>
                )}
              </div>
            </div>

            <div className="bg-slate-950 border border-cyan-500/30 rounded-2xl p-5">
              <h2 className="text-xl font-bold text-cyan-400 mb-4">
                LEVEL RISIKO
              </h2>

              <div className="space-y-4">
                <RiskBar color="bg-green-500" text="RENDAH 0 - 4" />
                <RiskBar color="bg-yellow-500" text="WASPADA 5 - 8" />
                <RiskBar color="bg-red-500" text="KRITIS ≥ 9" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-cyan-400 mb-1">
        {icon}
        <span>{label}</span>
      </div>

      <p className="text-slate-200">{value}</p>
    </div>
  );
}

function RiskBar({ color, text }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-5 h-5 rounded-full ${color}`}></div>
      <p>{text}</p>
    </div>
  );
}

 
        