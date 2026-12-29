const sorting = require("../../app");

describe("Books names test suit", () => {
  it("Books names should be sorted in ascending order", () => {
    const input = [
        "Гарри Поттер",
        "Властелин Колец",
        "Волшебник изумрудного города",
    ];

    const expected = [
        "Властелин Колец",
        "Волшебник изумрудного города",
        "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
    
  });
  it('Books names keep order for equal names', () => {
    const input = ["Властелин Колец", "властелин колец"];

    const output = sorting.sortByName(input);

    expect(output).toEqual(["Властелин Колец", "властелин колец"]);
  });
});
