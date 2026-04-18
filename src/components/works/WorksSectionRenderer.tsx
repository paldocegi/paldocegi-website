import type { WorkSection } from "@/content/works";
import WorksMachineTableSection from "@/components/works/WorksMachineTableSection";
import WorksEquipmentListSection from "@/components/works/WorksEquipmentListSection";

export default function WorksSectionRenderer({
  section,
  isFirst,
}: {
  section: WorkSection;
  isFirst: boolean;
}) {
  switch (section.layoutType) {
    case "machine-table":
      return <WorksMachineTableSection section={section} isFirst={isFirst} />;

    case "equipment-list":
      return <WorksEquipmentListSection section={section} isFirst={isFirst} />;

    default:
      return null;
  }
}
