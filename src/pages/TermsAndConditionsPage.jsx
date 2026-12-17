import LegalDocumentPage from '@/components/common/LegalDocumentPage';
import { TERMS_AND_CONDITIONS_CONTENT } from '@/constants';

function TermsAndConditionsPage() {
  return <LegalDocumentPage content={TERMS_AND_CONDITIONS_CONTENT} titleGap={34} />;
}

export default TermsAndConditionsPage;
