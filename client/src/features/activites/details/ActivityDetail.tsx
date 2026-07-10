import { Button, CardActions, CardContent, CardMedia, Typography } from "@mui/material";
import Card from "@mui/material/Card/Card";

type Props = {
    activity: Activity;
    cancelSelectActivity?: () => void;
}

export default function ActivityDetail({ activity, cancelSelectActivity }: Props) {
  return (
    <Card sx={{ borderRadius: 3}}>
        <CardMedia component="img" src={`/images/categoryImages/${activity.category}.jpg`} alt={activity.category} />
        <CardContent>
            <Typography variant="h5">{activity.title}</Typography>
            <Typography variant="subtitle1" fontWeight="light">{activity.date}</Typography>
            <Typography variant="body1">{activity.description}</Typography>
        </CardContent>
        <CardActions>
            <Button color="primary">Edit</Button>
            <Button color="inherit" onClick={cancelSelectActivity}>Cancel</Button>
        </CardActions>
    </Card>
  )
}
