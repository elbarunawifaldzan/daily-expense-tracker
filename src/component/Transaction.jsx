import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import { FaRegTrashAlt } from "react-icons/fa";
import formatRupiah from "../utils/formatRupiah";

const Transaction = ({ transaction }) => {
  const { deleteTransaction } = useContext(GlobalContext);
  const sign = transaction.amount < 0 ? "-" : "+";
  return (
    <div>
      <li className={transaction.amount < 0 ? "minus" : "plus"}>
        {transaction.text}{" "}
        <span>
          {sign}{formatRupiah(Math.abs(transaction.amount))}
        </span>
        <button
          onClick={() => deleteTransaction(transaction.id)}
          className="delete-button"
        >
          <FaRegTrashAlt size={20} />
        </button>
      </li>
    </div>
  );
};

export { Transaction };
