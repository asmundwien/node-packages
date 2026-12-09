import { architecture } from "@asmundwien/architecture";

export default architecture()
  .privateModule("dependency-cruiser", (cruiser) => {
    cruiser.privateModule("selectors");
  })
  .build();
