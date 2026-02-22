import "../styles/styles.css";
import { useState } from "react";

import Button from "../components/Button/Button";
import Counter from "../components/Counter/Counter";
import Input from "../components/Input/Input";

import { weathercodes } from "./types";
// !! Есть 2 основных способа вызова перерендера(обновления) компонента:
// 1 - изменения state(посредством вызова функции setState())
// 2 - изменение props
function Lesson_07() {
  // 12. enum
  // Создайте функцию, которая бы принимала следующие параметры:
  //   код погоды и функция decode, которая дает расшифровку погоды по коду.
  //   Функция должна возвращать строку, описывающую погоду. Таблица соответствия
  //   код-описание: SQ – шквал PO – пыльный вихрь FC - торнадо BR – дымка
  //   (видимость от 1 до 9 км) HZ – мгла (видимость менее 10 км) FU – дым
  //   (видимость менее 10 км) DS - пыльная буря (видимость менее 10 км) SS -
  //   песчаная буря (видимость менее 10 км) Подсказка: удобно использовать в
  //   одном из методов switch-case:
  const decode = (weatherCode: string): string => {
    switch (weatherCode) {
      case weathercodes.SQ: {
        return "шквал";
      }
      case weathercodes.PO: {
        return "пыльный вихрь";
      }
      case weathercodes.FC: {
        return "торнадо";
      }
      case weathercodes.BR: {
        return "дымка (видимость от 1 до 9 км)";
      }
      case weathercodes.HZ: {
        return "мгла (видимость менее 10 км)";
      }
      case weathercodes.FU: {
        return "дым (видимость менее 10 км)";
      }
      case weathercodes.DS: {
        return "пыльная буря (видимость менее 10 км)";
      }
      case weathercodes.SS: {
        return "песчаная буря (видимость менее 10 км) ";
      }
      default:
        return "This code doesn't exist";
    }
  };
  const weather = decode(weathercodes.PO);
  console.log(weather);

  ///////////////////////////////////////////////////////////////////////////////
  // 13. Generic
  //до использования generic/
  //const stringArray: string[] = ["a", "b", "c"];
  //const numberArray: number[] = [1, 2, 3];
  //const booleanArray: boolean[] = [true, false, true];

  //после использования generic
  type ArrayGenerator<Type> = Type[];
  const stringArray: ArrayGenerator<string> = ["a", "b", "c"];
  const numberArray: ArrayGenerator<number> = [1, 2, 3];
  const booleanArray: ArrayGenerator<boolean> = [true, false, true];

  //generic with objects
  interface Item3Value {
    model: string;
    articul: number;
  }
  interface Item<ValueType> {
    type: string;
    value: ValueType;
  }
  const item1: Item<number> = {
    type: "TV",
    value: 123456789,
  };
  const item2: Item<string> = {
    type: "PC",
    value: "Xiaomi Model 123",
  };
  const item3: Item<Item3Value> = {
    type: "PC",
    value: {
      model: "Apple Pro Book",
      articul: 123542525135135,
    },
  };

  const sendCounterResult = () => {
    //представим что мы должны отправить результат счетчика на сервер и нам нужен к нему доступ
    console.log(count);
  };

  const [count, setCount] = useState<number>(0);

  console.log("Count in Component:", count);

  const onMinus = (): void => {
    setCount((prevValue: number) => {
      return prevValue - 1;
    });
  };

  return (
    <div className="lesson_07_page_wrapper">
      <Button name="Simple Button" onClick={sendCounterResult} />

      <Input
        id="simple-input"
        name="simpleInput"
        placeholder="enter someting"
        label="simple Input"
      />
      <Counter count={count} onMinus={onMinus} onPlus={onPlus} />
    </div>
  );
}
export default Lesson_07;
