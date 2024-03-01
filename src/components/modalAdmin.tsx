import React, { ReactNode } from "react";

const ModalAdmin = ({
  children,
  modalOpen,
  setModalOpen,
}: {
  children: ReactNode;
  modalOpen: boolean;
  setModalOpen: Function;
}) => {
  return (
    <>
      {modalOpen && (
        <div className="bg-black/50 fized inset-0">
          <div className="flex justify-center items-center h-full">
            <div className="flex flex-col items-end bg-slate-300 w-1/2 p-10 p-5">
              <button
                onClick={() => setModalOpen(false)}
                className="text-2xl mb-3"
              >
                &times;
              </button>
              {children}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ModalAdmin;
