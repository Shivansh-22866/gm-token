import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";

const deployGmToken: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  await deploy("GmToken", {
    from: deployer,
    args: [],
    log: true,
    autoMine: true,
  });
};

export default deployGmToken;
deployGmToken.tags = ["GmToken"];
