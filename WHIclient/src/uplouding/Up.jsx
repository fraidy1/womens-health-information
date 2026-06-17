import Uploader from './Uploader';

const Up = ({ setContent, content, inputId, onUploadingChange, onUploaded }) => (
  <Uploader
    content={content}
    setContent={setContent}
    inputId={inputId}
    onUploadingChange={onUploadingChange}
    onUploaded={onUploaded}
  />
);

export default Up;
