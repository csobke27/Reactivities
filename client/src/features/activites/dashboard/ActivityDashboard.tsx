import { Grid2, List } from "@mui/material";
import ActivityList from "./ActivityList";

type Props = {
    activities: Activity[];
}

export default function ActivityDashboard({ activities }: Props) {
  return (
    <Grid2 container>
      <Grid2 size={9}>
        <List>
          <ActivityList activities={activities} />
          {/* {activities.map(activity => (
            <ListItem key={activity.id}>
              <ListItemText>{activity.title}</ListItemText>
            </ListItem>
          ))} */}
        </List>
      </Grid2>
    </Grid2>
  )
}
