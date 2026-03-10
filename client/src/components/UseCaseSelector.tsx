import React from "react";
import "../styles/UseCaseSelector.css";
import { USE_CASES } from "../utils/constants";

interface UseCaseSelectorProps {
  selectedUseCase: string | null;
  onSelectUseCase: (useCase: string) => void;
}

export const UseCaseSelector: React.FC<UseCaseSelectorProps> = ({
  selectedUseCase,
  onSelectUseCase,
}) => {
  return (
    <div className="use-case-selector">
      <h2>Choose Your Use Case</h2>
      <div className="use-cases-grid">
        {USE_CASES.map((useCase) => (
          <button
            key={useCase.id}
            className={`use-case-card ${
              selectedUseCase === useCase.id ? "active" : ""
            }`}
            onClick={() => onSelectUseCase(useCase.id)}
          >
            <span className="icon">{useCase.icon}</span>
            <h3>{useCase.name}</h3>
            <p>{useCase.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
