import Input from "../generic/input";

export default function UiInputs() {
  return (
    <div className="container">
      <div className="-m-2 flex flex-wrap">
        <div className="w-1/2 p-2 last:mb-0">
          <Input label="input title" placeholder="email" />
        </div>
        <div className="w-1/2 p-2 last:mb-0">
          <Input label="input title with right-side" endSide={"$"} />
        </div>
        <div className="w-1/2 p-2 last:mb-0">
          <Input label="input title with left-side" startSide={"$"} />
        </div>
        <div className="w-1/2 p-2 last:mb-0">
          <Input
            label="input title"
            showMsg={true}
            msg="error"
            msgType="danger"
          />
        </div>
        <div className="w-1/2 p-2 last:mb-0">
          <Input
            label="input title"
            showMsg={true}
            msg="warning"
            msgType="warning"
          />
        </div>
        <div className="w-1/2 p-2 last:mb-0">
          <Input
            label="input title"
            showMsg={true}
            msg="success"
            msgType="success"
          />
        </div>
        <div className="w-1/2 p-2 last:mb-0">
          <Input
            label="input title"
            showMsg={true}
            msg="info"
            msgType="info"
          />
        </div>
      </div>
    </div>
  );
}
