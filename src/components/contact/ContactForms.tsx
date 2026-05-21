import Container from '@/components/Container';
import InquiryForm from '@/components/contact/InquiryForm';
import SampleRequestForm from '@/components/contact/SampleRequestForm';

export default function ContactForms() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <InquiryForm />
          <SampleRequestForm />
        </div>
      </Container>
    </section>
  );
}
