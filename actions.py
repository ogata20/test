def alice_action(secret_square, board_state):
    """
    Alice's action: Determines which coin to flip.

    Args:
        secret_square (int): The secret square number (0-63).
        board_state (list[int]): A list of 64 integers representing the board.
                                 0 for heads (表), 1 for tails (裏).

    Returns:
        int: The square number of the coin to flip (0-63).
    """
    # Calculate the XOR sum of the indices of all tails-up coins.
    current_xor_sum = 0
    for i, coin_state in enumerate(board_state):
        if coin_state == 1:
            current_xor_sum ^= i

    # The square to flip is the XOR of the current sum and the secret square.
    square_to_flip = current_xor_sum ^ secret_square
    return square_to_flip


def bob_action(board_state):
    """
    Bob's action: Determines the secret square from the board state.

    Args:
        board_state (list[int]): A list of 64 integers representing the board
                                 after Alice has flipped one coin.
                                 0 for heads (表), 1 for tails (裏).

    Returns:
        int: The secret square number Bob has determined.
    """
    # Calculate the XOR sum of the indices of all tails-up coins.
    # This sum will be the secret square number.
    secret_square_guess = 0
    for i, coin_state in enumerate(board_state):
        if coin_state == 1:
            secret_square_guess ^= i

    return secret_square_guess
