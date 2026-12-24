type Props = {
  id?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: "white" | "mist";
  children: React.ReactNode;
};

/** 왼쪽에 제목, 오른쪽에 내용을 두는 안내 단락. */
export default function Section({ id, title, lead, tone = "white", children }: Props) {
  return (
    <section id={id} className={tone === "mist" ? "bg-mist" : ""}>
      <div className="container-x grid gap-x-10 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <h2 className="title-2 text-pine">{title}</h2>
          {lead && <div className="mt-4 max-w-md font-sans text-body">{lead}</div>}
        </div>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
