using System;

class Program
{
    static void Main()
    {
        Console.Write("please enter integer: ");
        int a = int.Parse(Console.ReadLine());

        Console.Write("please enter float: ");
        double b = double.Parse(Console.ReadLine());

        Console.Write("select operation (+,-,*,/): ");
        string operation = Console.ReadLine();

        switch (operation)
        {
            case "+":
                Console.WriteLine(a + b);
                break;
            case "-":
                Console.WriteLine(a - b);
                break;
            case "*":
                Console.WriteLine(a * b);
                break;
            case "/":
                Console.WriteLine(a / b);
                break;
            default:
                Console.WriteLine("Invalid operation");
                break;
        }
            
        
    }
    
}
