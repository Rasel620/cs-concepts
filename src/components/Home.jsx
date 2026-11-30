import { SUBJECTS, chapCount, conceptCount } from '../data';
import SubjectIcon from './SubjectIcon';

export default function Home({ onNavigate }) {
  return (
    <>
      <section className="hero">
        <h1>
          Assistant Programmer চাকরির প্রস্তুতি —<br />
          Core CS Concepts, বিস্তারিত বাংলায়
        </h1>
        <p>
          প্রতিটি subject-এর আলাদা page, প্রতিটি chapter-এর ভেতরে sub-concept গুলো English
          definition দিয়ে শুরু হয়ে বিস্তারিত Bangla ব্যাখ্যা, বাস্তব উদাহরণ, তুলনা-টেবিল, diagram ও
          figure দিয়ে সাজানো — যাতে পড়লেই concept পরিষ্কার হয়, শুধু মুখস্থ নয়।
        </p>
        <div className="qline">
          প্রতিটি chapter-এর concept আলোচনার শেষে আছে ধারাবাহিকভাবে নম্বর দেওয়া{' '}
          <b>Sample Question 1, 2, 3 …</b> — প্রতিটির ঠিক নিচে পূর্ণ সমাধান, figure, table আর ধাপে
          ধাপে হিসাবসহ। BST, Server Capacity ও Cache EMAT-এর মতো হিসাবের প্রশ্নগুলোর worked
          solution-ও সেখানেই পাবেন। বাম পাশের <b>Chapter Tree</b> (মোবাইলে ☰ menu) থেকে যেকোনো
          subject খুলে তার সব chapter দেখে সরাসরি সেই chapter-এ যাওয়া যায়, আর উপরের search দিয়ে
          যেকোনো concept বা প্রশ্নের লেখা খুঁজলেই সংশ্লিষ্ট chapter খুলবে।
        </div>
      </section>
      <div className="cards">
        {SUBJECTS.map((s) => (
          <a
            className="card"
            href={`#/s/${s.id}`}
            key={s.id}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`#/s/${s.id}`);
            }}
          >
            <SubjectIcon id={s.id} />
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
            <span className="meta">
              <span>
                <b>{chapCount(s)}</b> chapters
              </span>
              <span>
                <b>{conceptCount(s)}</b> concepts
              </span>
            </span>
          </a>
        ))}
      </div>
      <h2 className="sec-head">কীভাবে পড়বেন</h2>
      <p className="sec-sub" style={{ maxWidth: '70ch' }}>
        প্রথমে যেকোনো subject খুলে chapter অনুযায়ী পড়ুন। প্রতিটি chapter-এর শেষে আছে নম্বর দেওয়া{' '}
        <b>Sample Question</b> ও তাদের পূর্ণ উত্তর — পরীক্ষার আগে শুধু ওই অংশগুলো আর প্রতিটি
        concept-এর শেষে <b>Job Exam Focus</b> বাক্সগুলো revision দিলেই প্রস্তুতি সম্পূর্ণ হবে। উপরের
        search দিয়ে যেকোনো concept বা প্রশ্ন সরাসরি খুঁজতে পারবেন।
      </p>
    </>
  );
}
