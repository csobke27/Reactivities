import { Grid2 } from "@mui/material";
import ActivityList from "./ActivityList";
import ActivityDetail from "../details/ActivityDetail";

type Props = {
    activities: Activity[];
    selectedActivity?: Activity;
    selectActivity?: (id: string) => void;
    cancelSelectActivity?: () => void;
}

export default function ActivityDashboard({ activities, selectedActivity, selectActivity, cancelSelectActivity }: Props) {
  return (
    <Grid2 container spacing={3}>
      <Grid2 size={7}>
          <ActivityList activities={activities} selectActivity={selectActivity} />
      </Grid2>
      <Grid2 size={5}>
        {selectedActivity && <ActivityDetail activity={selectedActivity} cancelSelectActivity={cancelSelectActivity} />}
      </Grid2>
    </Grid2>
  )
}
