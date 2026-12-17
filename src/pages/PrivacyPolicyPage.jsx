import LegalDocumentPage from '@/components/common/LegalDocumentPage';
import { PRIVACY_POLICY_CONTENT } from '@/constants';

function PrivacyPolicyPage() {
  return <LegalDocumentPage content={PRIVACY_POLICY_CONTENT} titleGap={35} />;
}

export default PrivacyPolicyPage;
