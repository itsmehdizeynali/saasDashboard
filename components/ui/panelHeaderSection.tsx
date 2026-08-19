import Btn from "../generic/btn";
import Chip from "../generic/chip";
import PanelHeaderSection from "../generic/panelHeaderSection";

export default function UiPanelHeaderSection() {
  return (
    <>
    <div className="container mb-8">
      <PanelHeaderSection>
        test text
      </PanelHeaderSection>
    </div>

    <div className="container mb-8">
      <PanelHeaderSection
        endSide={
          <Btn
            size="sm"
            variant="gradient"
            icon="icon-right-arrow"
            iconPlace="end"
            className="ms-auto"
          >
            buy new challenge
          </Btn>
        }
      >
        test text
      </PanelHeaderSection>
    </div>
    
    <div className="container mb-8">
      <PanelHeaderSection
        endSide={
          <Chip color="neutral-light" className="ms-auto">
            account number:  553526875
          </Chip>
        }
      >
        test text
      </PanelHeaderSection>
    </div>
    
    <div className="container mb-8">
      <PanelHeaderSection
        endSide={
          <Chip color="neutral-light">
            level one
          </Chip>
        }
      >
        test text
      </PanelHeaderSection>
    </div>
    
    <div className="container mb-8">
      <PanelHeaderSection
        endSide={
          <>
          <Chip color="neutral-light" className="me-auto">
            level one
          </Chip>
          <Btn
            size="sm"
            variant="gradient"
            icon="icon-right-arrow"
            iconPlace="end"
          >
            buy new challenge
          </Btn>
          </>
        }
      >
        test text
      </PanelHeaderSection>
    </div>
    </>
  );
}
