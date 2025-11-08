using System;
namespace Task3 {
    public record Person(string Name, int Age);
    class Program {
        static void Main()
        {
            var p1 = new Person("guga", 27);
            var p2 = p1 with { Age = 28 };

            Console.WriteLine(p1);
            Console.WriteLine(p2);
        }
   }
}