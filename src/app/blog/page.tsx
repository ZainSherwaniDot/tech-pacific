import type { Metadata } from "next";
import PlaceHolder from "@/components/PlaceHolder/PlaceHolder";

export const metadata: Metadata = {
  title: "Blog | Tech Pacific Distribution FZCO",
  description:
    "There are no blog posts here yet. Contact Tech Pacific with a topic idea, question, or enquiry.",
};

export default function BlogPage() {
  return (
    <PlaceHolder
      breadcrumbParent={null}
      breadcrumbLabel="Blog"
      titleCopy="There are no blogs here yet."
      primaryButtonText="Talk to us"
      formEyebrow="SHARE YOUR IDEAS"
      formHeading="Have a topic in mind?"
      formDescription="There are no posts to browse yet. If you have a topic idea or a question for Tech Pacific, send a note to the team."
      formCardEyebrow="BLOG ENQUIRY"
      // formCardDescription="Share a topic idea, question, or other enquiry."
      enquiryTypes={["Article or story idea", "Media enquiry", "General question", "Other"]}
      enquiryLabel="I am contacting about"
      messageLabel="What would you like to discuss?"
      messagePlaceholder="Share your topic idea, question, or enquiry."
      // submitLabel="Prepare blog enquiry email"
      subjectPrefix="Blog enquiry"
    />
  );
}
