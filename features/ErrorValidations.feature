Feature: Ecommerce validations
    @Validation
    Scenario Outline: Placing the Order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username                      | password        |
            | mihhail.karuzin.est@gmail.com | FvV9@kqh.TCwnnQ |
            | nello@.com                    | popupopup       |