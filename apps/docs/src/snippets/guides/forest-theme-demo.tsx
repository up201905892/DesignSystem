import { Alert, Button, Card, CardBody, CardFooter, CardHeader, CardTitle } from '@up201905892/ui';
import './forest-theme.css';
import './theme-panel.css';

export function ForestThemeDemo() {
  return (
    <section data-theme="forest" className="theme-panel">
      <Card>
        <CardHeader>
          <CardTitle>Forest theme</CardTitle>
        </CardHeader>
        <CardBody>
          <Alert variant="success" title="Saved">
            The accent colour comes from the tokens of this theme.
          </Alert>
        </CardBody>
        <CardFooter>
          <Button>Continue</Button>
          <Button variant="secondary">Cancel</Button>
        </CardFooter>
      </Card>
    </section>
  );
}
