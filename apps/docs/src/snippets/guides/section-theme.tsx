import { Button, Card, CardBody, CardHeader, CardTitle } from '@up201905892/ui';
import './theme-panel.css';

// The page keeps its theme; only this section uses the dark one.
export function DarkSection() {
  return (
    <section data-theme="dark" className="theme-panel">
      <Card>
        <CardHeader>
          <CardTitle>Dark section</CardTitle>
        </CardHeader>
        <CardBody>
          <p>Everything inside this element reads the dark values of the tokens.</p>
          <Button>Upgrade</Button>
        </CardBody>
      </Card>
    </section>
  );
}
