import { Button, Card, CardBody, CardHeader, CardTitle } from '@up201905892/ui';
import './team-card.css';

export function TeamCard() {
  return (
    // className is merged with the library's classes, never replaces them.
    <Card className="team-card">
      <CardHeader>
        <CardTitle>Design team</CardTitle>
      </CardHeader>
      <CardBody>
        <p className="team-note">Eight members, two pending invitations.</p>
        <div className="team-toolbar">
          <Button size="sm">Invite</Button>
          <Button size="sm" variant="secondary">
            Export
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
