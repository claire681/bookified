import React from "react";
import UploadForm from "@/components/UploadForm";

const Page = () => {
    return (
        <main className="new-book">
            <div className="new-book-wrapper">
                <section>
                    <h1 className="page-title-xl mb-6">Add a New Book</h1>
                    <p className="subtitle">
                        Upload a PDF to generate your interactive interview
                    </p>
                </section>

                <UploadForm />
            </div>
        </main>
    );
};

export default Page;