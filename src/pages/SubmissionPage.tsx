import { ConferenceLayout } from "@/components/layout/ConferenceLayout";
import { Button } from "@/components/ui/button";
import { ExternalLink, FileText, Upload, Search, CheckCircle, Users, AlertCircle, Info } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Prepare Your Manuscript",
    description: "Format your paper according to Springer CCIS guidelines. Ensure all fonts are embedded and the document is properly anonymized for double-blind review.",
    icon: FileText,
  },
  {
    number: "2",
    title: "Create EasyChair Account",
    description: "If you do not have an EasyChair account, create one at easychair.org. Use your professional email address for correspondence.",
    icon: Users,
  },
  {
    number: "3",
    title: "Submit Your Paper",
    description: "Navigate to the DCS-CI 26 submission page, fill in the required metadata (title, abstract, keywords), and upload your PDF.",
    icon: Upload,
  },
  {
    number: "4",
    title: "Await Review",
    description: "Your paper will undergo rigorous peer review by the international Technical Program Committee. You will be notified of the decision by the stated deadline.",
    icon: Search,
  },
];

const SubmissionPage = () => {
  return (
    <ConferenceLayout>
      {/* Page header */}
      <div className="border-b bg-card">
        <div className="section-container">
          <h1 className="text-foreground">Submission Instructions</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Step-by-step guidance for preparing and submitting your paper to DCS-CI 26.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="section-container prose-academic">
        {/* Submission steps */}
        <section className="mb-12">
          <h2 className="mb-8">Submission Process</h2>

          <div className="space-y-6">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="flex gap-6 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {step.number}
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Button variant="cta" size="lg" asChild>
              <a href="https://easychair.org" target="_blank" rel="noopener noreferrer">
                Go to EasyChair
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </section>

        {/* Formatting requirements */}
        <section className="mb-12">
          <h2 className="mb-6">Formatting Requirements</h2>

          <div className="conference-card mb-6">
            <h3 className="mb-4 text-lg font-semibold">Springer CCIS Format</h3>
            <p className="mb-4 text-muted-foreground">
              All submissions must be formatted according to the Springer CCIS (Communications in Computer
              and Information Science) guidelines. LaTeX and Microsoft Word templates are available from the
              Springer website.
            </p>
            <Button variant="outline" asChild>
              <a href="https://www.springer.com/gp/computer-science/lncs/conference-proceedings-guidelines" target="_blank" rel="noopener noreferrer">
                Download Templates
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border bg-card p-4">
              <h4 className="mb-3 font-semibold text-foreground">Paper Length</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                  <span>Full Paper: 20 pages for main body and 30 pages in total including well-marked appendix</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                  <span>Including references and appendices</span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border bg-card p-4">
              <h4 className="mb-3 font-semibold text-foreground">File Format</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                  <span>Submit as PDF only</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                  <span>All fonts must be embedded</span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border bg-card p-4">
              <h4 className="mb-3 font-semibold text-foreground">Abstract</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                  <span>Maximum 250 words</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                  <span>Self-contained summary of contribution</span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border bg-card p-4">
              <h4 className="mb-3 font-semibold text-foreground">Keywords</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                  <span>3–5 keywords</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                  <span>Relevant to paper topics</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Anonymization */}
        <section className="mb-12">
          <h2 className="mb-6">Double-Blind Review</h2>

          <div className="rounded-lg border bg-destructive/5 border-destructive/20 p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="h-6 w-6 flex-shrink-0 text-destructive" />
              <div>
                <h3 className="mb-2 font-semibold text-foreground">Anonymization Required</h3>
                <p className="mb-4 text-muted-foreground">
                  DCS-CI 26 employs double-blind peer review. Authors must anonymize their submissions:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Remove author names and affiliations from the manuscript</li>
                  <li>• Avoid self-identifying references (use "the authors" instead of "we")</li>
                  <li>• Do not include acknowledgments that reveal identity</li>
                  <li>• Anonymize any supplementary materials</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Review process */}
        <section className="mb-12">
          <h2 className="mb-6">Review Process</h2>

          <p>
            All submissions undergo rigorous peer review by the international Technical Program Committee (TPC).
            Each paper is reviewed by at least three experts in the relevant domain. The review criteria include:
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Originality and novelty",
              "Technical soundness",
              "Relevance to conference themes",
              "Clarity of presentation",
              "Significance of contribution",
              "Quality of evaluation",
            ].map((criterion) => (
              <div key={criterion} className="flex items-center gap-3 rounded-md border bg-card p-3">
                <CheckCircle className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium text-foreground">{criterion}</span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-muted-foreground">
            The program chairs make final acceptance decisions based on reviewer recommendations, taking into
            account the overall program balance and quality threshold. Authors will receive detailed feedback
            from reviewers to support revision of accepted papers.
          </p>
        </section>

        {/* Questions */}
        <div className="mt-12 rounded-lg border bg-muted/50 p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-muted">
              <Info className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-foreground">Questions About Submission?</h3>
              <p className="text-muted-foreground">
                If you have questions about the submission process, paper formatting, or topic suitability,
                please contact the program chairs via the contact page. We are happy to assist prospective authors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ConferenceLayout>
  );
};

export default SubmissionPage;
