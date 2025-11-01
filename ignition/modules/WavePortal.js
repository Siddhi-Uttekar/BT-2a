import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("WavePortalModule", (m) => {
  const wavePortal = m.contract("WavePortal");
  return { wavePortal };
});
